-- Imita lo mínimo de Supabase para probar 001_cuentas.sql en una base local vacía.
\set ON_ERROR_STOP on
do $$ begin create role anon; exception when others then null; end $$; do $$ begin create role authenticated; exception when others then null; end $$;
create schema auth; create table auth.users(id uuid primary key default gen_random_uuid(), email text, email_confirmed_at timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('t.uid', true), '')::uuid $$;
grant usage on schema auth to anon, authenticated;
\i base/001_cuentas.sql
\i base/001_cuentas.sql
\i base/002_codigos_anuales.sql
\i base/002_codigos_anuales.sql
insert into public.duenos values ('dueno@x.com');
insert into auth.users values ('00000000-0000-0000-0000-00000000000a','dueno@x.com',now()),('00000000-0000-0000-0000-00000000000b','b@x.com',now()),('00000000-0000-0000-0000-00000000000c','dueno@x.com',null);
create function public.falla(q text) returns text language plpgsql as $$ begin execute q; return 'PASO'; exception when others then return sqlstate; end $$;
grant execute on function falla(text) to anon, authenticated;
set role anon;
select falla('select public.mi_cuenta()') anon_fn, falla('select * from public.datos') anon_tabla;
set role authenticated; set t.uid='00000000-0000-0000-0000-00000000000b';
select mi_cuenta()->>'tope' as "15", mi_cuenta()->>'dueno' as "false";
select falla('select * from public.datos') t1, falla('update public.cuentas set pro_hasta=now()+interval ''9 years''') t2, falla('select * from public.codigos') t3, falla('select public.crear_codigo(''x'')') f1, falla('select public.panel()') f2, falla('insert into public.duenos values (''b@x.com'')') t4;
select guardar_datos('{"a":1}',0), guardar_datos('{"a":2}',0), guardar_datos('{"a":3}',1), guardar_datos('{"a":4}',1);
set t.uid='00000000-0000-0000-0000-00000000000c'; select falla('select public.crear_codigo(''x'')') sin_confirmar;
set t.uid='00000000-0000-0000-0000-00000000000a'; select traer_datos() as "nulo: no ve lo de B";
select crear_codigo('Ana')->>'codigo' as k \gset
set t.uid='00000000-0000-0000-0000-00000000000b';
select round(((activar_codigo(lower(:'k'))->>'pro_hasta')::bigint/1000 - extract(epoch from now()))/86400) as "37", activar_codigo(:'k') as usado, activar_codigo('HND-1') as invalido;
set t.uid='00000000-0000-0000-0000-00000000000a'; select crear_codigo('Beto',365)->>'codigo' as k2 \gset
select falla('select public.crear_codigo(''x'',9999)') as "22023";
set t.uid='00000000-0000-0000-0000-00000000000b'; select falla('select public.crear_codigo(''x'',365)') as "42501", round(((activar_codigo(:'k2')->>'pro_hasta')::bigint/1000 - extract(epoch from now()))/86400) as "402";
select coach_sumar()->>'coach' as "1", mi_cuenta()->>'tope' as "100";
set t.uid='00000000-0000-0000-0000-00000000000a'; select panel();
set t.uid='00000000-0000-0000-0000-00000000000b'; select borrar_cuenta(); reset role; select count(*) as "0" from datos;
