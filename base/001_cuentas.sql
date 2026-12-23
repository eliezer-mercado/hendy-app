-- Cuentas de Hendy. Se ejecuta una vez en Supabase > SQL Editor. Se puede volver a correr sin perder datos.
-- Regla general: cada persona ve solo lo suyo, y Pro, códigos y cupos solo cambian a través de las funciones de abajo.
begin;

create table if not exists public.datos (
  usuario uuid primary key references auth.users(id) on delete cascade,
  d jsonb not null check (jsonb_typeof(d) = 'object' and octet_length(d::text) < 3000000),
  version integer not null default 1,
  actualizado timestamptz not null default now()
);
create table if not exists public.cuentas (
  usuario uuid primary key references auth.users(id) on delete cascade,
  creada timestamptz not null default now(),
  regalo_hasta timestamptz not null default now() + interval '7 days',
  pro_hasta timestamptz
);
create table if not exists public.uso_coach (
  usuario uuid not null references auth.users(id) on delete cascade,
  mes text not null,
  n integer not null default 0,
  primary key (usuario, mes)
);
create table if not exists public.codigos (
  codigo text primary key,
  para text not null default '',
  dias integer not null default 30 check (dias between 1 and 366),
  creado timestamptz not null default now(),
  vence timestamptz not null default now() + interval '15 days',
  canjeado timestamptz,
  canjeado_por uuid references auth.users(id) on delete set null
);
create table if not exists public.duenos (correo text primary key);
-- El correo del dueño se agrega aparte, para no publicarlo: insert into public.duenos values ('correo@ejemplo.com');

-- Sin permisos directos ni políticas: a estas tablas solo se llega por las funciones.
alter table public.datos enable row level security;
alter table public.cuentas enable row level security;
alter table public.uso_coach enable row level security;
alter table public.codigos enable row level security;
alter table public.duenos enable row level security;
revoke all on public.datos, public.cuentas, public.uso_coach, public.codigos, public.duenos from public, anon, authenticated;

create or replace function public.es_dueno() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.users u join public.duenos d on d.correo = lower(u.email) where u.id = auth.uid() and u.email_confirmed_at is not null)
$$;

create or replace function public.mes_actual() returns text language sql stable set search_path = '' as $$
  select to_char(now() at time zone 'America/Asuncion', 'YYYY-MM')
$$;

-- Estado de la cuenta. La primera vez la crea y arranca el regalo de 7 días.
create or replace function public.mi_cuenta() returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); c public.cuentas; usadas integer;
begin
  if u is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  insert into public.cuentas (usuario) values (u) on conflict do nothing;
  select * into c from public.cuentas where usuario = u;
  select n into usadas from public.uso_coach where usuario = u and mes = public.mes_actual();
  return jsonb_build_object(
    'pro_hasta', coalesce(floor(extract(epoch from c.pro_hasta) * 1000), 0),
    'regalo_hasta', floor(extract(epoch from c.regalo_hasta) * 1000),
    'mes', public.mes_actual(), 'coach', coalesce(usadas, 0),
    'tope', case when c.pro_hasta > now() then 100 when c.regalo_hasta > now() then 15 else 5 end,
    'dueno', public.es_dueno());
end $$;

create or replace function public.coach_sumar() returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  insert into public.uso_coach (usuario, mes, n) values (auth.uid(), public.mes_actual(), 1)
    on conflict (usuario, mes) do update set n = public.uso_coach.n + 1;
  return public.mi_cuenta();
end $$;

create or replace function public.traer_datos() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('d', d, 'version', version) from public.datos where usuario = auth.uid()
$$;

-- Guarda solo si nadie guardó antes desde otro teléfono. Si pasó, devuelve lo que hay para unirlo.
create or replace function public.guardar_datos(p_d jsonb, p_version integer) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); v integer;
begin
  if u is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  if p_version = 0 then
    insert into public.datos (usuario, d) values (u, p_d) on conflict do nothing returning version into v;
  else
    update public.datos set d = p_d, version = version + 1, actualizado = now() where usuario = u and version = p_version returning version into v;
  end if;
  if v is null then return jsonb_build_object('ok', false, 'actual', public.traer_datos()); end if;
  return jsonb_build_object('ok', true, 'version', v);
end $$;

-- Cada código sirve una sola vez. Los días se suman a los que ya tenía.
create or replace function public.activar_codigo(p_codigo text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); k text := regexp_replace(upper(coalesce(p_codigo, '')), '[^A-Z0-9]', '', 'g'); c public.codigos;
begin
  if u is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  perform public.mi_cuenta();
  if k like 'HND%' then k := substr(k, 4); end if;
  select * into c from public.codigos where codigo = k for update;
  if not found then return jsonb_build_object('error', 'invalido'); end if;
  if c.canjeado is not null then return jsonb_build_object('error', 'usado'); end if;
  if c.vence < now() then return jsonb_build_object('error', 'vencido'); end if;
  update public.codigos set canjeado = now(), canjeado_por = u where codigo = k;
  update public.cuentas set pro_hasta = greatest(now(), pro_hasta, regalo_hasta) + make_interval(days => c.dias) where usuario = u;
  return public.mi_cuenta();
end $$;

create or replace function public.borrar_cuenta() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin_sesion' using errcode = '28000'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- Solo para el dueño.
create or replace function public.crear_codigo(p_para text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare k text := upper(substr(md5(gen_random_uuid()::text || gen_random_uuid()::text), 1, 16)); v timestamptz;
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  insert into public.codigos (codigo, para) values (k, left(coalesce(p_para, ''), 80)) returning vence into v;
  return jsonb_build_object('codigo', 'HND-' || substr(k,1,4) || '-' || substr(k,5,4) || '-' || substr(k,9,4) || '-' || substr(k,13,4), 'vence', v);
end $$;

create or replace function public.panel() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  return jsonb_build_object(
    'cuentas', (select count(*) from public.cuentas),
    'pro', (select count(*) from public.cuentas where pro_hasta > now()),
    'regalo', (select count(*) from public.cuentas where regalo_hasta > now() and coalesce(pro_hasta, now()) <= now()),
    'preguntas', (select coalesce(sum(n), 0) from public.uso_coach where mes = public.mes_actual()),
    'codigos', (select coalesce(jsonb_agg(x order by x.creado desc), '[]') from (
      select 'HND-…' || right(c.codigo, 4) as codigo, c.para, c.creado, c.vence, c.canjeado from public.codigos c order by c.creado desc limit 50) x));
end $$;

revoke execute on function public.es_dueno(), public.mes_actual(), public.mi_cuenta(), public.coach_sumar(), public.traer_datos(), public.guardar_datos(jsonb, integer), public.activar_codigo(text), public.borrar_cuenta(), public.crear_codigo(text), public.panel() from public, anon, authenticated;
grant usage on schema public to authenticated;
grant execute on function public.mi_cuenta(), public.coach_sumar(), public.traer_datos(), public.guardar_datos(jsonb, integer), public.activar_codigo(text), public.borrar_cuenta(), public.crear_codigo(text), public.panel() to authenticated;
commit;
notify pgrst, 'reload schema';
