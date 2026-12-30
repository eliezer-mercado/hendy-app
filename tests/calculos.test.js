import test from "node:test";
import assert from "node:assert/strict";
import * as c from "../src/lib/calculos.js";
const { resumenMes, vencimientos } = c;
import { leer, alEscribir, plata, numero, cambio, redondear } from "../src/lib/dinero.js";
import { iso, sumarDias, sumarMeses, diasDelMes } from "../src/lib/fecha.js";
import { vacio, migrarV5, unir, ejemplo, validarRespaldo } from "../src/lib/estado.js";
import { LECCIONES } from "../src/data/lecciones.js";
import { diagnostico, PREGUNTAS } from "../src/data/diagnosticos.js";

const g = (fecha, monto, cat = "comida") => ({ id: fecha + monto + cat, tipo: "g", monto, cat, fecha });

test("decimales: 24,5 y 24.5 son 24.5; 50.000 guaraníes son 50000", () => {
  assert.equal(leer("24,5", 2), 24.5); assert.equal(leer("24.5", 2), 24.5);
  assert.equal(leer("19,52", 2), 19.52); assert.equal(leer("1.234,56", 2), 1234.56); assert.equal(leer("50.000", 2), 50000);
  assert.equal(leer("50.000", 0), 50000); assert.equal(alEscribir("1234567", 0), "1.234.567"); assert.equal(alEscribir("24,", 2), "24,"); assert.equal(alEscribir("1234,567", 2), "1.234,56");
  assert.equal(alEscribir("1.2345", 2), "12.345");
  assert.equal(plata(1234.5, "BRL"), "R$\u00a01.234,50"); assert.equal(plata(-500, "PYG"), "−G\u00a0500"); assert.equal(numero(0), "0");
});
test("fechas en hora local, también a las 23:30 del último día del año", () => {
  assert.equal(iso(new Date(2026, 11, 31, 23, 30)), "2026-12-31");
  assert.equal(sumarDias("2026-12-31", 1), "2027-01-01"); assert.equal(sumarMeses("2026-01", -1), "2025-12"); assert.equal(diasDelMes("2028-02"), 29);
});
test("racha: días distintos, no lecciones", () => {
  assert.equal(c.racha(["2026-12-22", "2026-12-22", "2026-12-21"], "2026-12-22"), 2);
  assert.equal(c.racha(["2026-12-21", "2026-12-20"], "2026-12-22"), 2);
  assert.equal(c.racha(["2026-12-20"], "2026-12-22"), 0);
});
test("cupo diario y estado", () => {
  const e = { ...vacio(), ingreso: 3000, ahorroPct: 10 };
  const r = c.resumenMes(e, [g("2026-11-10", 1200)], "2026-11-15");
  assert.equal(r.presupuesto, 2700); assert.equal(r.queda, 1500); assert.equal(r.diasQuedan, 16); assert.equal(r.hoyQueda, 1500 / 16); assert.equal(r.proyeccion, 2400); assert.equal(r.estado, "calma");
  const h = c.resumenMes(e, [g("2026-11-10", 1200), g("2026-11-15", 100)], "2026-11-15");
  assert.equal(Math.round(h.hoyQueda * 100), Math.round((1500 / 16 - 100) * 100));
  assert.equal(c.resumenMes(e, [g("2026-11-02", 2800)], "2026-11-15").estado, "fuego");
});
test("el alquiler del día 1 no dispara la proyección; lo fijo pendiente se reserva", () => {
  const e = { ...vacio(), ingreso: 3000, limites: { casa: 1000, servicios: 200 } };
  const r = c.resumenMes(e, [g("2026-11-01", 1000, "casa")], "2026-11-01");
  assert.equal(r.proyeccion, 1200); assert.equal(r.fijoPendiente, 200); assert.equal(r.cupoDia, 1500 / 30);
});
test("deudas: cuota conocida, orden y deuda impagable", () => {
  const p = c.planDeudas([{ id: 1, nombre: "a", saldo: 1000, tasa: 12, min: 88.85 }], 0);
  assert.equal(p.meses, 12); assert.ok(Math.abs(p.intereses - 66.19) < 0.2);
  const ds = [{ id: 1, saldo: 5000, tasa: 40, min: 200 }, { id: 2, saldo: 1000, tasa: 10, min: 50 }];
  const a = c.planDeudas(ds, 300, "avalancha"), b = c.planDeudas(ds, 300, "bola");
  assert.ok(a.intereses < b.intereses); assert.equal(b.salida[0].id, 2);
  assert.ok(c.planDeudas([{ id: 1, saldo: 1000, tasa: 60, min: 40 }]).nunca);
});
test("simuladores", () => {
  const k = c.credito(5000000, 24, 12); assert.equal(Math.round(k.cuota), 472798); assert.equal(Math.round(k.efectiva * 100), 2682);
  assert.equal(Math.round(c.ahorro(100, 8, 240).total), 58902); assert.equal(c.credito(1200, 0, 12).cuota, 100);
});
test("puntaje siempre entre 0 y 100, y sube al aprender", () => {
  const d = ejemplo("es", new Date(2026, 11, 22)); const p = c.puntaje(d.e, d.movs, "2026-12-22");
  assert.ok(p.total > 0 && p.total <= 100); assert.equal(p.partes.reduce((s, x) => s + x.max, 0), 100);
  assert.ok(c.puntaje({ ...d.e, lecciones: LECCIONES.map((l) => l.id) }, d.movs, "2026-12-22").total > p.total);
  assert.ok(Number.isFinite(c.puntaje(vacio(), [], "2026-12-22").total));
});
test("migra hendy_v5 sin perder nada", () => {
  const { e, movs } = migrarV5({ userName: "Eli", lang: "es", completed: [1, 2, 2], gastos: [{ id: 9, monto: 50000, fecha: "2026-11-20" }], goal: { nombre: "Casa", objetivo: 100, ahorrado: 40 }, retos: [{ id: 3, nombre: "Moto", objetivo: 10, ahorrado: 5 }], xp: 30, proUntil: 99, userData: { answers: { situacion: "estable", deuda: "sin_deudas", meta: "casa" } } });
  assert.equal(movs[0].monto, 50000); assert.deepEqual(e.lecciones, [1, 2]); assert.equal(c.ahorradoEn(e.metas[0]), 40); assert.equal(e.metas.length, 2); assert.equal(e.proHasta, 99);
  assert.equal(migrarV5({}), null);
});
test("unir dos dispositivos: gana lo más nuevo y lo borrado no revive", () => {
  const a = { e: { ...vacio(), ts: 5, nombre: "A" }, movs: [{ id: "x", ts: 9, del: true }] }, b = { e: { ...vacio(), ts: 2, nombre: "B" }, movs: [{ id: "x", ts: 3 }, { id: "y", ts: 1 }] };
  const u = unir(a, b); assert.equal(u.e.nombre, "A"); assert.equal(u.movs.length, 2); assert.equal(c.vivos(u.movs).length, 1);
});
test("respaldo: ida y vuelta, y rechaza archivos ajenos", () => {
  const d = ejemplo("es"); const v = validarRespaldo(JSON.stringify({ app: "hendy", ...d }));
  assert.equal(v.movs.length, d.movs.length); assert.equal(v.e.proHasta, 0); assert.throws(() => validarRespaldo("{}"));
});
test("contenido completo en los dos idiomas", () => {
  assert.equal(LECCIONES.length, 21);
  LECCIONES.forEach((l) => ["es", "pt"].forEach((k) => { const x = l[k]; ["titulo", "cat", "gancho", "cuerpo", "dato", "accion"].forEach((f) => assert.ok(x[f], l.id + k + f)); assert.equal(x.quiz.o.length, 3); assert.ok(x.quiz.o[x.quiz.r]); assert.doesNotMatch(JSON.stringify(x), /NXB/); }));
  ["es", "pt"].forEach((k) => { const [s, d, m] = PREGUNTAS[k].map((p) => p.opciones.map((o) => o.value)); s.forEach((a) => d.forEach((b) => m.forEach((x) => assert.ok(diagnostico({ situacion: a, deuda: b, meta: x }, k).primer_paso)))); });
});
test("la asesoría suma aparte del sueldo estimado; el sueldo no se cuenta dos veces", () => {
  const e = { ...vacio(), ingreso: 9750000, ahorroPct: 10 }, i = (monto, cat, x = {}) => ({ id: cat + monto, tipo: "i", monto, cat, fecha: "2026-12-22", ...x });
  const r = c.resumenMes(e, [i(2030000, "extra")], "2026-12-23"); assert.equal(r.ingreso, 11780000); assert.equal(r.queda, 10602000);
  assert.equal(c.resumenMes(e, [i(9750000, "sueldo"), i(2030000, "negocio")], "2026-12-23").ingreso, 11780000);
  assert.equal(c.resumenMes(e, [i(2030000, "sueldo")], "2026-12-23").ingreso, 9750000);
  assert.equal(c.resumenMes(e, [i(2030000, "sueldo", { aparte: true })], "2026-12-23").ingreso, 11780000);
  assert.equal(c.resumenMes(e, [i(2030000, "extra", { aparte: false })], "2026-12-23").ingreso, 9750000);
});
test("si hoy se usó el cupo, dice cuánto queda por día desde mañana", () => {
  const r = c.resumenMes({ ...vacio(), ingreso: 3000, ahorroPct: 0 }, [g("2026-11-21", 2100)], "2026-11-21");
  assert.ok(r.hoyQueda < 0); assert.equal(r.desdeManana, 100);
});
test("pagar cuota: sin interés, con interés una vez por mes, y último pago", () => {
  const j = c.pagarCuota({ id: 1, saldo: 2730000, tasa: 0, min: 546000 }, 546000, "2026-12"); assert.equal(j.deuda.saldo, 2184000); assert.equal(j.capital, 546000);
  const a = c.pagarCuota({ id: 1, saldo: 1200, tasa: 12, min: 100 }, 100, "2026-12", 2); assert.equal(a.interes, 12); assert.equal(a.deuda.saldo, 1112); assert.equal(a.capital, 88);
  const b = c.pagarCuota(a.deuda, 100, "2026-12", 2); assert.equal(b.interes, 0); assert.equal(b.deuda.saldo, 1012);
  const f = c.pagarCuota({ id: 1, saldo: 50, tasa: 0, min: 100 }, 100, "2026-12"); assert.equal(f.pago, 50); assert.equal(f.deuda.saldo, 0); assert.equal(c.planDeudas([f.deuda]), null);
});
test("lección semanal: 3 días distintos de la misma semana, una sola vez", () => {
  let e = vacio(); const dia = (d) => { const x = c.anotarDia(e, d); e = { ...e, diasGasto: x.diasGasto, premios: x.premios }; return x.gana; };
  assert.equal(dia("2026-12-21"), false); assert.equal(dia("2026-12-21"), false); assert.equal(dia("2026-12-23"), false); assert.equal(c.abiertas(e), 5);
  assert.equal(dia("2026-12-27"), true); assert.equal(dia("2026-12-26"), false); assert.equal(c.abiertas(e), 6);
  assert.equal(dia("2026-12-28"), false); assert.equal(c.semana(e, "2026-12-28").n, 1);
  assert.equal(c.leccionAbierta(e, 6, false), true); assert.equal(c.leccionAbierta(e, 7, false), false); assert.equal(c.leccionAbierta(e, 21, true), true);
});
test("cierre de mes: totales, categorías y comparación", () => {
  const e = { ...vacio(), ingreso: 1000 }, x = c.cierre(e, [g("2026-10-02", 100), g("2026-11-01", 300), g("2026-11-02", 100, "salidas"), g("2026-11-02", 50), g("2026-11-05", 1), g("2026-11-06", 1)], "2026-11", "2026-12-23");
  assert.equal(x.gastado, 452); assert.equal(x.sobro, 548); assert.equal(x.top[0].id, "comida"); assert.equal(x.top[0].antes, 100); assert.equal(x.anotados, 4); assert.ok(x.vale); assert.equal(x.proyeccion, 452);
});
test("gastos fijos: se reservan hasta pagarlos y no consumen el cupo de hoy", () => {
  const e = { ...vacio(), ingreso: 4000000, ahorroPct: 0, limites: { casa: 1500000 }, fijos: [{ id: "a", nombre: "Alquiler", monto: 1000000, cat: "casa", dia: 5 }, { id: "g", nombre: "Gimnasio", monto: 200000, cat: "salud", dia: 31 }] };
  const antes = resumenMes(e, [], "2026-11-10");
  assert.equal(antes.fijoPendiente, 1200000);
  const pago = { id: "m", tipo: "g", monto: 1000000, cat: "casa", fecha: "2026-11-10", fijo: "a", ts: 1 };
  const r = resumenMes(e, [pago], "2026-11-10");
  assert.equal(r.fijoPendiente, 200000); assert.equal(r.gastadoHoy, 0); assert.equal(Math.round(r.cupoDia), Math.round(antes.cupoDia)); assert.equal(r.proyeccion, 1200000);
  const gim = resumenMes(e, [pago, { ...pago, id: "n", monto: 200000, cat: "salud", fijo: "g" }], "2026-11-10");
  assert.equal(gim.proyeccion, 1200000); assert.equal(gim.gastadoHoy, 0);
});
test("vencimientos: día 31 en meses cortos, vencido, pagado, borrado y mes nuevo", () => {
  const e = { ...vacio(), fijos: [{ id: "a", nombre: "Luz", monto: 10, cat: "servicios", dia: 31 }, { id: "b", nombre: "Agua", monto: 5, cat: "servicios", dia: 3, listo: "2026-11" }], deudas: [{ id: "d", nombre: "Moto", saldo: 50, min: 100, tasa: 0, dia: 8 }, { id: "x", nombre: "Fiado", saldo: 50, min: 10, tasa: 0 }] };
  const v = vencimientos(e, [], "2026-11-10"), de = (id) => v.find((x) => x.id === id);
  assert.equal(v.length, 3); assert.equal(de("a").fecha, "2026-11-30"); assert.equal(de("b").pagado, true); assert.equal(de("d").faltan, -2); assert.equal(de("d").monto, 50);
  const m = { id: "m", tipo: "g", monto: 10, cat: "servicios", fecha: "2026-11-09", fijo: "a", ts: 1 };
  assert.equal(vencimientos(e, [m], "2026-11-10").find((x) => x.id === "a").pagado, true);
  assert.equal(vencimientos(e, [{ ...m, del: true }], "2026-11-10").find((x) => x.id === "a").pagado, false);
  assert.equal(vencimientos(e, [m], "2026-12-01").find((x) => x.id === "a").pagado, false); assert.equal(vencimientos(e, [], "2026-12-01").find((x) => x.id === "b").pagado, false);
});
test("otra moneda: dólares y reales a guaraníes, y al revés", () => {
  const T = { USD: 6000, BRL: 1200 };
  assert.equal(cambio(T, "USD", "PYG"), 6000); assert.equal(cambio(T, "USD", "BRL"), 5); assert.equal(redondear(32.5 * cambio(T, "USD", "PYG"), "PYG"), 195000); assert.equal(redondear(1000 * cambio(T, "PYG", "BRL"), "BRL"), 0.83); assert.equal(cambio(T, "ARS", "PYG"), 0);
});

test("meta con fecha imposible: propone una fecha que entra en el ingreso", () => {
  const m = { id: "a", nombre: "Fondo", objetivo: 58500000, base: 1178000, fecha: "2026-12-31", aportes: [] };
  const e = { ...vacio(), ingreso: 10000000, ahorroPct: 10, metas: [m] }, r = c.ritmoMeta(m, e, [], "2026-12-24");
  assert.equal(r.alcanza, false); assert.equal(r.esteMes, true); assert.equal(r.meses, 58); assert.equal(r.posible, "2031-10-31");
  assert.equal(c.ritmoMeta({ ...m, fecha: r.posible }, e, [], "2026-12-24").alcanza, true);
  const dos = { ...e, metas: [m, { ...m, id: "b" }] }; assert.equal(c.ritmoMeta(m, dos, [], "2026-12-24").puede, 500000);
  assert.equal(c.ritmoMeta(m, { ...e, ingreso: 0 }, [], "2026-12-24").posible, null);
  assert.equal(c.ritmoMeta(m, { ...e, ingreso: 1000000 }, [], "2026-12-24").posible, null);
});

test("cada lección habla en la moneda de su idioma", () => {
  for (const l of LECCIONES) {
    assert.doesNotMatch(JSON.stringify(l.es), /\$ ?\d/, "es " + l.id);
    assert.doesNotMatch(JSON.stringify(l.pt), /(^|[^R])\$ ?\d|G \d/, "pt " + l.id);
  }
});

test("los consejos dan una indicación clara (Calculá, Calcule), no describen (Calculás, Calcula)", async () => {
  const { readFileSync } = await import("node:fs");
  for (const f of ["diagnosticos", "lecciones"]) for (const [, x] of readFileSync(`src/data/${f}.js`, "utf8").matchAll(/"(?:primer_paso|accion)": "(.*?)",?\n/g)) {
    assert.doesNotMatch(x, /^(Este mes )?[^ ]+(ás|és|ís) /);
    assert.doesNotMatch(x, /^(Este m[eê]s )?(anota|calcula|define|pesquisa|separa|coloca|lista|pega|verifica|faz|abre) /i);
  }
});

test("temas del mes: completos, sin mezclar monedas y con la llave correcta", async () => {
  const { TEMAS } = await import("../src/data/meses.js"), ids = [...LECCIONES, ...TEMAS.flatMap((x) => x.lecciones)].map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const x of TEMAS) { assert.equal(x.lecciones.length, 4); for (const l of x.lecciones) { assert.ok(l.id > 100);
    for (const k of ["es", "pt"]) { const y = l[k]; for (const f of ["titulo", "cat", "gancho", "cuerpo", "dato", "accion"]) assert.ok(y[f], l.id + k + f); assert.equal(y.quiz.o.length, 3); assert.ok(y.quiz.o[y.quiz.r]); assert.equal(y.quiz.r, l.es.quiz.r); }
    assert.doesNotMatch(JSON.stringify(l.es), /\$ ?\d/); assert.doesNotMatch(JSON.stringify(l.pt), /(^|[^R])\$ ?\d|G \d/); } }
  const e = vacio(), id = TEMAS[0].lecciones[1].id;
  assert.equal(c.temas("2026-12-31").length, 0); assert.equal(c.temas("2027-01-01").length, 1);
  assert.equal(c.leccionAbierta(e, id, false), false); assert.equal(c.leccionAbierta(e, id, true), true);
  assert.equal(c.leccionAbierta({ ...e, elegidas: { "2027-01": id } }, id, false), true);
  assert.equal(c.proximaLeccion({ ...e, elegidas: { "2027-01": id } }, "2027-01-05", false).id, id);
  assert.equal(c.deBase({ lecciones: [1, 2, id] }), 2);
});

test("ahorro por semana: redondea para arriba y alcanza la meta", async () => {
  const { porSemana } = await import("../src/lib/dinero.js"), { TEMAS } = await import("../src/data/meses.js");
  assert.equal(porSemana(400000), 93000); assert.equal(porSemana(52000), 12000); assert.equal(porSemana(400, "BRL"), 93); assert.equal(porSemana(0), 0);
  for (const m of [150000, 975000, 1169667]) assert.ok(porSemana(m) * 52 >= m * 12);
  const cats = ["Básicos", "Ahorro", "Deudas", "Pagos", "Emprender", "Inversión"];
  for (const l of [...LECCIONES, ...TEMAS.flatMap((x) => x.lecciones)]) assert.ok(cats.includes(l.es.cat), l.id + l.es.cat);
});

test("gráfico del mes: 4 partes y el resto, siempre suma 100", () => {
  const x = c.reparto({ a: 1, b: 1, c: 1 }); assert.equal(x.partes.reduce((s, p) => s + p.pct, 0), 100);
  const y = c.reparto({ a: 50, b: 20, c: 10, d: 8, e: 7, f: 5 }); assert.equal(y.partes.length, 5); assert.deepEqual([y.partes[4].id, y.partes[4].x, y.partes[4].pct, y.total], ["resto", 12, 12, 100]);
  assert.equal(c.reparto({ a: 5, b: 4, c: 3, d: 2, e: 1 }).partes[4].id, "e"); assert.deepEqual(c.reparto({}), { total: 0, partes: [] });
});
test("el gráfico de ingresos muestra solo lo que ya entró; lo que falta cobrar va aparte", () => {
  const e = { ...vacio(), ingreso: 3000, ahorroPct: 10 }, i = (monto, cat) => ({ id: cat, tipo: "i", monto, cat, fecha: "2026-12-05" });
  const f = (movs) => [c.fuentes(movs, "2026-12"), c.porEntrar(resumenMes(e, movs, "2026-12-20"))];
  assert.deepEqual(f([]), [{}, 3000]); assert.deepEqual(f([i(3000, "sueldo"), i(500, "extra")]), [{ sueldo: 3000, extra: 500 }, 0]);
  assert.deepEqual(f([i(500, "extra")]), [{ extra: 500 }, 3000]);
});

test("mientras falta cobrar, el día sale de la plata que hay y no del sueldo que no llegó", () => {
  const fijos = [{ id: "a", nombre: "Luz", monto: 100, cat: "servicios", dia: 28 }, { id: "b", nombre: "Net", monto: 50, cat: "servicios", dia: 3 }, { id: "z", nombre: "Alq", monto: 900, cat: "casa", dia: 6 }];
  const e = { ...vacio(), ingreso: 9000, ahorroPct: 10, fijos, caja: { n: 1150, neto: -40, cobro: "2027-01-05" } }, hoy = "2026-12-27", g = { id: "g", tipo: "g", monto: 40, cat: "comida", fecha: "2026-12-20" };
  const de = (movs, x = e, h = hoy) => c.enMano(x, movs, resumenMes(x, movs, h), h);
  const a = de([g]); assert.deepEqual([a.tiene, a.reservado, a.dias], [1150, 1100, 9]); // luz, net de diciembre y de enero, y el alquiler vencido
  const e2 = { ...e, fijos: fijos.slice(0, 2) }; assert.deepEqual([de([g], e2).libre, de([g], e2).hoyQueda], [950, 950 / 9]);
  const h = { ...g, id: "h", monto: 100, fecha: hoy }; assert.equal(de([g, h], e2).tiene, 1050); assert.ok(Math.abs(de([g, h], e2).hoyQueda - (950 / 9 - 100)) < 1e-9);
  assert.equal(de([g, { id: "s", tipo: "i", cat: "sueldo", monto: 9000, fecha: hoy, aparte: false }], e2), null);
  assert.equal(de([g], e2, "2027-01-05"), null); assert.equal(de([g], { ...e2, caja: null }), null); assert.equal(de([g], e2, "2027-01-02").dias, 3);
});

test("el sueldo cobrado a fin de mes es para vivir el mes siguiente", () => {
  const e = { ...vacio(), ingreso: 3000 }, i = (fecha, monto = 3000, aparte = false) => ({ id: fecha, tipo: "i", cat: "sueldo", monto, fecha, aparte });
  const falta = (movs, hoy) => c.porEntrar(resumenMes(e, movs, hoy));
  assert.equal(falta([i("2026-12-31")], "2027-01-01"), 0); assert.equal(falta([i("2026-12-25")], "2027-01-10"), 0); assert.equal(falta([i("2026-12-24")], "2027-01-10"), 3000);
  assert.equal(falta([i("2026-12-31", 1000)], "2027-01-01"), 2000); assert.equal(falta([i("2026-12-31", 3000, true)], "2027-01-01"), 3000);
  assert.equal(falta([i("2026-12-05")], "2026-12-06"), 0); assert.equal(falta([i("2026-11-05")], "2026-12-27"), 3000);
  assert.equal(falta([i("2026-12-31")], "2027-02-01"), 3000); assert.equal(resumenMes(e, [i("2026-12-31")], "2027-01-01").ingreso, 3000);
});

test("me deben: orden por atraso, y un sueldo de otro mes no tapa el de este", () => {
  const e = { ...vacio(), ingreso: 3000, cobros: [{ id: "a", quien: "X", clase: "cliente", saldo: 500, fecha: "" }, { id: "b", quien: "Y", clase: "sueldo", saldo: 3000, fecha: "2026-12-05" }, { id: "c", quien: "Z", clase: "prestamo", saldo: 0, fecha: "2026-01-01" }] };
  const r = c.cobros(e, "2026-12-27"); assert.deepEqual([r.lista.map((x) => x.id), r.total, r.vencido, r.lista[0].atraso], [["b", "a"], 3500, 3000, 22]);
  const paga = (hoy) => { const m = { id: "m", ...c.movCobro(e.cobros[1], 3000, hoy) }; return c.porEntrar(resumenMes(e, [m], hoy)); };
  assert.equal(paga("2026-12-28"), 0); assert.equal(paga("2027-01-08"), 3000); assert.deepEqual([c.movCobro(e.cobros[0], 5, "2026-12-01").cat, c.movCobro(e.cobros[0], 5, "2026-12-01").aparte], ["negocio", true]);
});

test("deuda que empieza más adelante: no suma ni figura atrasada hasta su mes", () => {
  const d = { id: "j", nombre: "José", saldo: 1230000, tasa: 0, min: 246000, dia: 8, desde: "2027-01" }, e = { ...vacio(), ingreso: 4000000, ahorroPct: 0, deudas: [d] };
  assert.equal(vencimientos(e, [], "2026-12-29").length, 0);
  assert.equal(c.proximaCuota(d, "2026-12-29"), "2027-01-08");
  assert.equal(resumenMes(e, [], "2026-12-29").quedaDia ?? 0, resumenMes({ ...e, deudas: [] }, [], "2026-12-29").quedaDia ?? 0);
  const v = vencimientos(e, [], "2027-01-05")[0]; assert.equal(v.faltan, 3); assert.equal(v.pagado, false);
  assert.equal(vencimientos(e, [], "2027-01-10")[0].faltan, -2);
  assert.equal(c.planDeudas([d], 0, "avalancha", "2026-12-29").meses, 5);
  assert.equal(c.planDeudas([{ ...d, desde: "2027-03" }], 0, "avalancha", "2026-12-29").meses, 7);
  // la cuota de este mes, si todavía no se pagó, cuenta: 5 cuotas desde enero terminan en mayo se mire cuando se mire
  assert.equal(c.planDeudas([d], 0, "avalancha", "2027-01-05").meses, 4);
  assert.equal(c.planDeudas([c.pagarCuota(d, 246000, "2027-01").deuda], 0, "avalancha", "2027-01-08").meses, 4);
  assert.equal(c.planDeudas([{ ...d, saldo: 200000 }], 0, "avalancha", "2027-01-05").meses, 0);
  const antes = c.pagarCuota(d, 246000, "2026-12").deuda; assert.equal(antes.desde, "2027-02"); assert.equal(c.proximaCuota(antes, "2026-12-29"), "2027-02-08");
  const enMes = c.pagarCuota(d, 246000, "2027-01").deuda; assert.equal(enMes.desde, "2027-01"); assert.equal(c.proximaCuota(enMes, "2027-01-08"), "2027-02-08");
  assert.equal(c.proximaCuota({ ...d, dia: 31, desde: "2027-02" }, "2026-12-29"), "2027-02-28");
  const vieja = { ...d, desde: undefined }; assert.equal(vencimientos({ ...e, deudas: [vieja] }, [], "2026-12-29")[0].faltan, -21);
});

test("¿cuadra con tu banco?: cuenta desde el día que se cargó la plata", () => {
  const H = "2026-12-20", m = (id, monto, fecha, tipo = "g") => ({ id, tipo, monto, cat: tipo === "g" ? "comida" : "sueldo", fecha, nota: "", ts: 1 });
  const antes = [m("a", 50000, "2026-12-18"), m("b", 20000, H)], cu = c.contar(antes, 1000000, H);
  assert.equal(c.esperado(cu, antes), 1000000);
  assert.equal(c.esperado(cu, [...antes, m("c", 30000, "2026-12-19")]), 1000000); // un gasto viejo ya estaba en el saldo
  assert.equal(c.esperado(cu, [...antes, m("d", 15000, H), m("e", 5000, "2026-12-22"), m("i", 200000, "2026-12-23", "i")]), 1180000);
  assert.equal(c.esperado(cu, [antes[0], { ...antes[1], del: true }]), 1020000); // borrar uno de ese día devuelve la plata
  assert.equal(c.esperado(c.contar(antes, 3000000, H, 2500000), [...antes, m("s", 2500000, H, "i")]), 3000000); // el sueldo que ya estaba no se suma dos veces
  const g = (...a) => [{ id: "g", nombre: "Viaje", objetivo: 1, base: 700000, aportes: a.map(([f, m]) => ({ f, m })) }];
  const cm = c.contar(antes, 1000000, H, 0, g(["2026-12-10", 90000], [H, 30000])); assert.equal(cm.guardado, 30000);
  assert.equal(c.esperado(cm, antes, g(["2026-12-10", 90000], [H, 30000])), 1000000); // lo guardado antes no se resta
  assert.equal(c.esperado(cm, antes, g(["2026-12-10", 90000], [H, 30000], [H, 50000], ["2026-12-24", 100000], ["2026-12-26", -20000])), 870000); // guarda y retira
  assert.equal(c.esperado({ ...cu }, antes, []), 1000000); const { guardado, ...vieja } = cm; assert.equal(c.esperado(vieja, antes, g([H, 30000])), 1000000);
  assert.deepEqual(c.cuadra(1000000, 955000), { dif: -45000, bien: false }); assert.equal(c.cuadra(1000000, 1000800).bien, true); assert.equal(c.cuadra(100.1, 98.5, 2).dif, -1.6);
});

test("el aviso cae el día antes del vencimiento y siempre a futuro", async () => {
  const { avisoPrevio: a } = await import("../src/lib/fecha.js");
  assert.deepEqual(a(5, "2026-12-29", "2027-01-01"), { dia: "2027-01-04", regla: "FREQ=MONTHLY;BYMONTHDAY=4" });
  assert.equal(a(20, "2026-12-10", "2026-12-20").dia, "2026-12-19");
  assert.equal(a(11, "2026-12-10", "2026-12-11").dia, "2027-01-10"); // el de hoy ya pasó
  assert.deepEqual(a(1, "2026-12-29", "2027-01-01"), { dia: "2026-12-31", regla: "FREQ=MONTHLY;BYMONTHDAY=-1" });
  assert.deepEqual(a(31, "2027-01-31", "2027-02-01"), { dia: "2027-02-27", regla: "FREQ=MONTHLY;BYMONTHDAY=-2" });
  assert.equal(a(30, "2027-01-31", "2027-02-01").dia, "2027-02-28");
});
