-- Pilotos con organizaciones. Se ejecuta una vez en Supabase > SQL Editor, después de 001 y 002. Se puede volver a correr sin perder datos.
-- Qué se guarda de cada persona del grupo: qué días abrió cada sección, y si hizo el diagnóstico (sí o no). Nada más.
-- Tataí es para mayores de 18: por eso no hay grupos de colegios.
-- El informe se calcula acá adentro y solo devuelve totales: cualquier número menor a 10 sale vacío.
begin;

create table if not exists public.grupos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (length(nombre) between 2 and 80),
  tipo text not null check (tipo in ('cooperativa', 'universidad', 'empresa')),
  codigo text not null unique,
  cupo integer not null default 200 check (cupo between 1 and 200),
  dias integer not null default 60 check (dias = 60),
  canjes integer not null default 0,
  cerrado boolean not null default false,
  creado timestamptz not null default now()
);
create table if not exists public.miembros (
  usuario uuid primary key references auth.users(id) on delete cascade,
  grupo uuid not null references public.grupos(id) on delete cascade,
  unido date not null,
  acepto timestamptz not null default now(),
  aviso integer not null,
  diagnostico date,
  d30 boolean not null default false,
  d60 boolean not null default false
);
create index if not exists miembros_grupo on public.miembros (grupo);
create table if not exists public.actividad (
  usuario uuid not null references public.miembros(usuario) on delete cascade,
  dia date not null,
  seccion text not null check (seccion in ('inicio', 'gastos', 'plan', 'academia', 'coach')),
  primary key (usuario, dia, seccion)
);
create index if not exists actividad_dia on public.actividad (dia);
-- Un piloto por cuenta, aunque la persona salga del grupo: si no, se podría renovar Pro sin fin.
alter table public.cuentas add column if not exists piloto timestamptz;
-- Tamaño de las preguntas al Coach, para saber cuánto cuestan. No guarda el texto.
alter table public.uso_coach add column if not exists entrada bigint not null default 0, add column if not exists salida bigint not null default 0;

alter table public.grupos enable row level security;
alter table public.miembros enable row level security;
alter table public.actividad enable row level security;
revoke all on public.grupos, public.miembros, public.actividad from public, anon, authenticated;

create or replace function public.dia_actual() returns date language sql stable set search_path = '' as $$ select (now() at time zone 'America/Asuncion')::date $$;
create or replace function public.leer_codigo_grupo(p text) returns text language sql immutable set search_path = '' as $$
  select translate(regexp_replace(regexp_replace(upper(coalesce(p, '')), '[^A-Z0-9]', '', 'g'), '^TAT', ''), 'OIL', '011')
$$;
create or replace function public.tapar(n bigint) returns bigint language sql immutable set search_path = '' as $$ select case when n >= 10 then n end $$;

-- Igual que antes, más el grupo.
create or replace function public.mi_cuenta() returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); c public.cuentas; usadas integer; g jsonb;
begin
  if u is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  insert into public.cuentas (usuario) values (u) on conflict do nothing;
  -- Limpieza del detalle viejo. Va acá porque esta función corre cada vez que alguien abre la app con cuenta.
  delete from public.actividad where dia < public.dia_actual() - 240;
  select * into c from public.cuentas where usuario = u;
  select n into usadas from public.uso_coach where usuario = u and mes = public.mes_actual();
  select jsonb_build_object('nombre', x.nombre, 'tipo', x.tipo, 'hasta', m.unido + x.dias, 'activo', public.dia_actual() <= m.unido + x.dias)
    into g from public.miembros m join public.grupos x on x.id = m.grupo where m.usuario = u;
  return jsonb_build_object(
    'pro_hasta', coalesce(floor(extract(epoch from c.pro_hasta) * 1000), 0),
    'regalo_hasta', floor(extract(epoch from c.regalo_hasta) * 1000),
    'mes', public.mes_actual(), 'coach', coalesce(usadas, 0),
    'tope', case when c.pro_hasta > now() then 100 when c.regalo_hasta > now() then 15 else 5 end,
    'dueno', public.es_dueno(), 'grupo', g);
end $$;

-- Para mostrar el aviso antes de aceptar. No cambia nada.
create or replace function public.ver_grupo(p_codigo text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare x public.grupos;
begin
  if auth.uid() is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  select * into x from public.grupos where codigo = public.leer_codigo_grupo(p_codigo);
  if not found then return jsonb_build_object('error', 'invalido'); end if;
  if exists (select 1 from public.cuentas where usuario = auth.uid() and piloto is not null) then return jsonb_build_object('error', 'ya_usaste'); end if;
  if x.cerrado then return jsonb_build_object('error', 'cerrado'); end if;
  if x.canjes >= x.cupo then return jsonb_build_object('error', 'lleno'); end if;
  return jsonb_build_object('nombre', x.nombre, 'tipo', x.tipo, 'dias', x.dias);
end $$;

create or replace function public.unirse_grupo(p_codigo text, p_aviso integer, p_diagnostico boolean) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); x public.grupos; hoy date := public.dia_actual(); v timestamptz;
begin
  if u is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  if p_aviso is null or p_aviso < 1 then raise exception 'falta_aceptar' using errcode = '22023'; end if;
  perform public.mi_cuenta();
  select * into x from public.grupos where codigo = public.leer_codigo_grupo(p_codigo) for update;
  if not found then return jsonb_build_object('error', 'invalido'); end if;
  select piloto into v from public.cuentas where usuario = u for update;
  if v is not null then return jsonb_build_object('error', 'ya_usaste'); end if;
  if x.cerrado then return jsonb_build_object('error', 'cerrado'); end if;
  if x.canjes >= x.cupo then return jsonb_build_object('error', 'lleno'); end if;
  update public.grupos set canjes = canjes + 1 where id = x.id;
  insert into public.miembros (usuario, grupo, unido, aviso, diagnostico) values (u, x.id, hoy, p_aviso, case when p_diagnostico then hoy end);
  -- Los 60 días corren desde hoy. A quien ya pagó Pro se le suman a lo que le queda.
  update public.cuentas set piloto = now(), pro_hasta = greatest(now(), pro_hasta) + make_interval(days => x.dias) where usuario = u;
  return public.mi_cuenta();
end $$;

-- La app avisa qué sección se abrió hoy. Fuera de un piloto en curso no guarda nada.
create or replace function public.marcar_uso(p_seccion text, p_diagnostico boolean) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); hoy date := public.dia_actual(); m public.miembros; fin integer;
begin
  if u is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  select * into m from public.miembros where usuario = u;
  if not found then return; end if;
  select dias into fin from public.grupos where id = m.grupo;
  if hoy > m.unido + fin then return; end if;
  insert into public.actividad (usuario, dia, seccion) values (u, hoy, p_seccion) on conflict do nothing;
  -- "Sigue": abrió la app en la semana que termina el día 30 o el día 60.
  update public.miembros set diagnostico = coalesce(diagnostico, case when p_diagnostico then hoy end),
    d30 = d30 or hoy - unido between 24 and 30, d60 = d60 or hoy - unido between 54 and 60 where usuario = u;
end $$;

-- Salir borra lo medido de esa persona. Pro le queda.
create or replace function public.salir_grupo() returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  delete from public.miembros where usuario = auth.uid();
  return public.mi_cuenta();
end $$;

create or replace function public.coach_tokens(p_entrada integer, p_salida integer) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  insert into public.uso_coach (usuario, mes, entrada, salida) values (auth.uid(), public.mes_actual(), least(greatest(coalesce(p_entrada, 0), 0), 50000), least(greatest(coalesce(p_salida, 0), 0), 10000))
    on conflict (usuario, mes) do update set entrada = public.uso_coach.entrada + excluded.entrada, salida = public.uso_coach.salida + excluded.salida;
end $$;

-- Solo para el dueño.
create or replace function public.crear_grupo(p_nombre text, p_tipo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare k text := upper(substr(md5(gen_random_uuid()::text || gen_random_uuid()::text), 1, 10)); v uuid;
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  insert into public.grupos (nombre, tipo, codigo) values (btrim(p_nombre), p_tipo, k) returning id into v;
  return jsonb_build_object('id', v);
end $$;

create or replace function public.cerrar_grupo(p_id uuid, p_cerrado boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  update public.grupos set cerrado = p_cerrado where id = p_id;
end $$;

create or replace function public.mis_grupos() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  return jsonb_build_object(
    'mes', public.mes_actual(),
    'coach', (select jsonb_build_object('preguntas', coalesce(sum(n), 0), 'entrada', coalesce(sum(entrada), 0), 'salida', coalesce(sum(salida), 0)) from public.uso_coach where mes = public.mes_actual()),
    'grupos', (select coalesce(jsonb_agg(x order by x.creado desc), '[]') from (
      select g.id, g.nombre, g.tipo, 'TAT-' || substr(g.codigo, 1, 5) || '-' || substr(g.codigo, 6, 5) as codigo, g.cupo, g.canjes, g.cerrado, to_char(g.creado at time zone 'America/Asuncion', 'YYYY-MM') as desde, g.creado from public.grupos g) x));
end $$;

-- El informe para la organización. Ni el dueño ve números menores a 10.
create or replace function public.informe_grupo(p_id uuid, p_mes text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare g public.grupos; hoy date := public.dia_actual(); ini date; fin date; corte date; reg bigint; r jsonb;
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  select * into g from public.grupos where id = p_id;
  if not found then return jsonb_build_object('error', 'invalido'); end if;
  if p_mes !~ '^\d{4}-(0[1-9]|1[0-2])$' then raise exception 'mes_invalido' using errcode = '22023'; end if;
  ini := (p_mes || '-01')::date; fin := (ini + interval '1 month')::date - 1; corte := least(fin, hoy);
  if ini > hoy or ini < (date_trunc('month', hoy) - interval '6 months')::date then return jsonb_build_object('error', 'fuera_de_fecha'); end if;
  select count(*) into reg from public.miembros where grupo = g.id and unido <= corte;
  r := jsonb_build_object('nombre', g.nombre, 'tipo', g.tipo, 'mes', p_mes, 'parcial', fin >= hoy, 'corte', corte, 'registrados', public.tapar(reg));
  if reg < 10 then return r || jsonb_build_object('pocos', true); end if;
  return r || jsonb_build_object(
    'diagnosticos', (select public.tapar(count(*)) from public.miembros where grupo = g.id and unido <= corte and diagnostico <= corte),
    'activos', (select public.tapar(count(distinct a.usuario)) from public.actividad a join public.miembros m using (usuario) where m.grupo = g.id and a.dia between ini and corte),
    -- Cada semana va de lunes a domingo y cuenta en el mes de su lunes.
    'semanas', (select coalesce(jsonb_agg(jsonb_build_object('lunes', s.l, 'en_curso', s.l + 6 >= hoy, 'n', (select public.tapar(count(distinct a.usuario)) from public.actividad a join public.miembros m using (usuario) where m.grupo = g.id and a.dia between s.l and s.l + 6)) order by s.l), '[]')
      from (select d::date as l from generate_series(ini::timestamp, corte::timestamp, interval '1 day') d where extract(isodow from d) = 1) s where s.l + 6 >= (g.creado at time zone 'America/Asuncion')::date),
    'dia30', (select jsonb_build_object('de', public.tapar(count(*)), 'n', case when count(*) >= 10 then public.tapar(count(*) filter (where d30)) end) from public.miembros where grupo = g.id and unido + 30 < hoy and unido + 30 <= fin),
    'dia60', (select jsonb_build_object('de', public.tapar(count(*)), 'n', case when count(*) >= 10 then public.tapar(count(*) filter (where d60)) end) from public.miembros where grupo = g.id and unido + 60 < hoy and unido + 60 <= fin),
    'secciones', (select jsonb_object_agg(s.x, (select public.tapar(count(distinct a.usuario)) from public.actividad a join public.miembros m using (usuario) where m.grupo = g.id and a.seccion = s.x and a.dia between ini and corte)) from unnest(array['inicio', 'gastos', 'plan', 'academia', 'coach']) s(x)));
end $$;

revoke execute on function public.dia_actual(), public.leer_codigo_grupo(text), public.tapar(bigint), public.mi_cuenta(), public.ver_grupo(text), public.unirse_grupo(text, integer, boolean), public.marcar_uso(text, boolean), public.salir_grupo(), public.coach_tokens(integer, integer), public.crear_grupo(text, text), public.cerrar_grupo(uuid, boolean), public.mis_grupos(), public.informe_grupo(uuid, text) from public, anon, authenticated;
grant execute on function public.mi_cuenta(), public.ver_grupo(text), public.unirse_grupo(text, integer, boolean), public.marcar_uso(text, boolean), public.salir_grupo(), public.coach_tokens(integer, integer), public.crear_grupo(text, text), public.cerrar_grupo(uuid, boolean), public.mis_grupos(), public.informe_grupo(uuid, text) to authenticated;
commit;
notify pgrst, 'reload schema';
