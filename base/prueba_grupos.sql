-- Prueba de 003_grupos.sql, en una base local vacía. Corre primero prueba.sql. Si algo no da, corta con error.
\i base/prueba.sql
\i base/003_grupos.sql
\i base/003_grupos.sql
create function public.igual(que text, a anyelement, b anyelement) returns text language plpgsql as $$ begin if a is distinct from b then raise exception 'MAL: % dio % y se esperaba %', que, a, b; end if; return 'ok ' || que; end $$;
grant execute on function igual(text, anyelement, anyelement) to anon, authenticated;
create function public.p(n int) returns uuid language sql immutable as $$ select ('10000000-0000-0000-0000-' || lpad(n::text, 12, '0'))::uuid $$;
insert into auth.users select p(n), 'p' || n || '@x.com', now() from generate_series(1, 230) n;
set role anon;
select igual('anon ' || f, falla('select public.' || f), '42501') from unnest(array['mis_grupos()', 'ver_grupo(''x'')', 'marcar_uso(''inicio'',true)', 'unirse_grupo(''x'',1,true)', 'coach_tokens(1,1)']) f;
set role authenticated; set t.uid = '10000000-0000-0000-0000-000000000001';
select igual('persona ' || q, falla(q), '42501') from unnest(array['select * from public.grupos', 'select * from public.miembros', 'select * from public.actividad', 'insert into public.grupos(nombre,tipo,codigo) values (''a'',''empresa'',''b'')', 'select public.crear_grupo(''Coop'',''cooperativa'')', 'select public.mis_grupos()', 'select public.informe_grupo(gen_random_uuid(),''2026-12'')', 'select public.cerrar_grupo(gen_random_uuid(),true)', 'select public.tapar(3)']) q;
set t.uid = '00000000-0000-0000-0000-00000000000a';
select crear_grupo('Coop Prueba', 'cooperativa')->>'id' as g \gset
select crear_grupo('Empresa Prueba', 'empresa')->>'id' as gc \gset
select igual('colegios no', falla('select public.crear_grupo(''x y'',''colegio'')'), '23514');
select x->>'codigo' as k from jsonb_array_elements(mis_grupos()->'grupos') x where x->>'id' = :'g' \gset
select x->>'codigo' as kc from jsonb_array_elements(mis_grupos()->'grupos') x where x->>'id' = :'gc' \gset
-- Unirse
set t.uid = '10000000-0000-0000-0000-000000000001';
select igual('aviso obligatorio', falla('select public.unirse_grupo(''x'',null,true)'), '22023'), igual('código malo', ver_grupo('TAT-1')->>'error', 'invalido'), igual('ver no une', ver_grupo(lower(:'k'))->>'nombre', 'Coop Prueba'), igual('sin grupo', mi_cuenta()->>'grupo', null);
select marcar_uso('inicio', true);
select igual('60 días justos', round((((unirse_grupo(:'k', 1, false)->>'pro_hasta')::bigint / 1000 - extract(epoch from now())) / 86400))::int, 60);
select igual('tope', mi_cuenta()->>'tope', '100'), igual('una sola vez', unirse_grupo(:'k', 1, false)->>'error', 'ya_usaste');
select marcar_uso('inicio', false), marcar_uso('inicio', true), igual('sección rara', falla('select public.marcar_uso(''deudas'',false)'), '23514');
reset role; select igual('no duplica', (select count(*) from actividad), 1::bigint), igual('diag', (select diagnostico from miembros), dia_actual());
set role authenticated; select salir_grupo(); select igual('Pro le queda', mi_cuenta()->>'tope', '100'), igual('no vuelve a entrar', ver_grupo(:'k')->>'error', 'ya_usaste');
reset role; select igual('salir borra lo medido', (select count(*) from actividad), 0::bigint);
set role authenticated; set t.uid = '10000000-0000-0000-0000-000000000230'; select igual('empresa', unirse_grupo(:'kc', 1, true)->>'tope', '100');
-- Cupo: entran 199 más y el siguiente queda afuera
reset role;
do $$ declare n int; k text; begin select codigo into k from public.grupos where tipo = 'cooperativa'; for n in 2..200 loop perform set_config('t.uid', public.p(n)::text, false); if public.unirse_grupo(k, 1, n <= 150) ? 'error' then raise exception 'no entró %', n; end if; end loop; end $$;
set role authenticated; set t.uid = '10000000-0000-0000-0000-000000000201'; select igual('lleno', unirse_grupo(:'k', 1, true)->>'error', 'lleno');
reset role; select igual('cupo', (select canjes from grupos where id = :'g'), 200);
-- Historia inventada: se corre el tiempo hacia atrás y se cargan días de uso
update grupos set creado = now() - interval '100 days' where id = :'g';
update miembros set unido = dia_actual() - 70, diagnostico = case when diagnostico is null then null else dia_actual() - 70 end, d30 = (split_part(usuario::text, '-', 5)::int <= 81), d60 = (split_part(usuario::text, '-', 5)::int <= 10) where grupo = :'g';
insert into actividad select p(n), dia_actual(), 'inicio' from generate_series(2, 60) n;
insert into actividad select p(n), dia_actual(), 'coach' from generate_series(2, 10) n;
insert into actividad select p(n), dia_actual(), 'gastos' from generate_series(2, 11) n;
set role authenticated; set t.uid = '00000000-0000-0000-0000-00000000000a';
select informe_grupo(:'g', to_char(now() at time zone 'America/Asuncion', 'YYYY-MM')) as i \gset
select jsonb_pretty(:'i');
select igual('registrados', :'i'::jsonb->>'registrados', '199'), igual('diagnósticos', :'i'::jsonb->>'diagnosticos', '149'), igual('activos', :'i'::jsonb->>'activos', '59'), igual('30', :'i'::jsonb->'dia30'->>'n', '80'), igual('60 son 9: vacío', :'i'::jsonb->'dia60'->>'n', null), igual('coach son 9: vacío', :'i'::jsonb->'secciones'->>'coach', null), igual('gastos son 10', :'i'::jsonb->'secciones'->>'gastos', '10');
select igual('grupo de 1: nada', informe_grupo(:'gc', to_char(now() at time zone 'America/Asuncion', 'YYYY-MM')) ?| array['diagnosticos', 'semanas', 'secciones', 'activos'], false), igual('mes futuro', informe_grupo(:'g', '2099-01')->>'error', 'fuera_de_fecha');
select cerrar_grupo(:'gc', true); set t.uid = '10000000-0000-0000-0000-000000000202'; select igual('cerrado', unirse_grupo(:'kc', 1, true)->>'error', 'cerrado');
-- Pasados los 60 días no se guarda más nada
set t.uid = '10000000-0000-0000-0000-000000000100'; select marcar_uso('plan', true); reset role; select igual('fuera del piloto no mide', (select count(*) from actividad where usuario = p(100)), 0::bigint);
-- La ventana del día 30, y borrar la cuenta se lleva todo
update miembros set unido = dia_actual() - 24, d30 = false where usuario = p(100); update miembros set unido = dia_actual() - 31, d30 = false where usuario = p(101); update miembros set unido = dia_actual() - 23, d30 = false where usuario = p(102);
set role authenticated; set t.uid = '10000000-0000-0000-0000-000000000100'; select marcar_uso('plan', true); set t.uid = '10000000-0000-0000-0000-000000000101'; select marcar_uso('plan', true); set t.uid = '10000000-0000-0000-0000-000000000102'; select marcar_uso('plan', true);
select coach_tokens(1500, 700), coach_tokens(-5, 99999999);
reset role; select igual('ventana', (select string_agg(d30::text, ',' order by usuario) from miembros where usuario in (p(100), p(101), p(102))), 'true,false,false'), igual('tokens', (select entrada || '/' || salida from uso_coach where usuario = p(102)), '1500/10700');
set role authenticated; select borrar_cuenta(); reset role; select igual('borrar cuenta', (select count(*) from miembros where usuario = p(102)) + (select count(*) from actividad where usuario = p(102)), 0::bigint);
insert into actividad values (p(100), dia_actual() - 241, 'plan'), (p(100), dia_actual() - 240, 'plan');
set role authenticated; set t.uid = '10000000-0000-0000-0000-000000000003'; select mi_cuenta(); reset role; select igual('lo viejo se borra', (select count(*) from actividad where dia < dia_actual() - 200), 1::bigint);
\echo TODO BIEN
