-- Códigos de 30 días o de un año. Se ejecuta una vez, después de 001_cuentas.sql.
begin;
drop function if exists public.crear_codigo(text);
create or replace function public.crear_codigo(p_para text, p_dias integer default 30) returns jsonb language plpgsql security definer set search_path = '' as $$
declare k text := upper(substr(md5(gen_random_uuid()::text || gen_random_uuid()::text), 1, 16)); v timestamptz;
begin
  if not public.es_dueno() then raise exception 'no_autorizado' using errcode = '42501'; end if;
  if p_dias not in (30, 365) then raise exception 'dias_invalidos' using errcode = '22023'; end if;
  insert into public.codigos (codigo, para, dias) values (k, left(coalesce(p_para, ''), 80), p_dias) returning vence into v;
  return jsonb_build_object('codigo', 'HND-' || substr(k,1,4) || '-' || substr(k,5,4) || '-' || substr(k,9,4) || '-' || substr(k,13,4), 'vence', v, 'dias', p_dias);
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
      select 'HND-…' || right(c.codigo, 4) as codigo, c.para, c.dias, c.creado, c.vence, c.canjeado from public.codigos c order by c.creado desc limit 50) x));
end $$;
revoke execute on function public.crear_codigo(text, integer), public.panel() from public, anon, authenticated;
grant execute on function public.crear_codigo(text, integer), public.panel() to authenticated;
commit;
notify pgrst, 'reload schema';
