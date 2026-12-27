import test from "node:test";
import assert from "node:assert/strict";
import { paraNube, unir3, vacio } from "../src/lib/estado.js";
const e = (x) => ({ ...vacio(), nombre: "Ana", ts: 1, ...x }), d = (x, movs = []) => ({ e: e(x), movs });
const meta = (x) => ({ id: "m", nombre: "Casa", objetivo: 10, base: 0, fecha: "", aportes: [{ f: "1", m: 1 }], ...x });
test("cambios en dos teléfonos: se conservan los dos", () => {
  const base = e({ metas: [meta()], deudas: [{ id: "d", nombre: "T", saldo: 100, tasa: 1, min: 1 }], xp: 10, dias: ["2026-01-01"] });
  const a = { e: { ...base, ts: 5, xp: 15, dias: ["2026-01-01", "2026-01-03"], metas: [meta({ aportes: [{ f: "1", m: 1 }, { f: "3", m: 3 }] })], deudas: [{ ...base.deudas[0], saldo: 80 }] }, movs: [{ id: "x", ts: 2 }] };
  const b = { e: { ...base, ts: 9, xp: 12, ingreso: 7, dias: ["2026-01-01", "2026-01-02"], metas: [meta({ aportes: [{ f: "1", m: 1 }, { f: "2", m: 2 }] }), meta({ id: "n" })], deudas: [{ ...base.deudas[0], saldo: 90 }] }, movs: [{ id: "y", ts: 3 }] };
  const r = unir3(base, a, b);
  assert.equal(r.e.xp, 17); assert.equal(r.e.ingreso, 7); assert.equal(r.e.deudas[0].saldo, 70); assert.equal(r.movs.length, 2);
  assert.deepEqual(r.e.dias, ["2026-01-01", "2026-01-02", "2026-01-03"]); assert.equal(r.e.metas.find((m) => m.id === "m").aportes.length, 3); assert.equal(r.e.metas.length, 2);
});
test("lo borrado en un lado no revive, y el orden de los campos no cuenta como cambio", () => {
  const base = e({ metas: [meta(), meta({ id: "z" })] }), girada = Object.fromEntries(Object.entries(meta()).reverse());
  const r = unir3(base, { e: { ...base, ts: 3, metas: [meta({ nombre: "Moto" })] }, movs: [] }, { e: { ...base, ts: 9, metas: [girada, meta({ id: "z" })] }, movs: [] });
  assert.deepEqual(r.e.metas.map((m) => m.nombre), ["Moto"]);
});
test("un teléfono nuevo recibe todo y no pisa la cuenta; Pro y la charla no viajan", () => {
  const r = unir3(null, { e: { ...vacio(), lang: "pt", moneda: "BRL", ts: 99, proHasta: 5 }, movs: [] }, d({ ingreso: 9, metas: [meta()] }, [{ id: "x", ts: 1 }]));
  assert.equal(r.e.moneda, "PYG"); assert.equal(r.e.ingreso, 9); assert.equal(r.e.proHasta, 5); assert.equal(r.movs.length, 1);
  const n = paraNube(d({ proHasta: 9, chat: [1] })); assert.ok(!("proHasta" in n.e) && !("chat" in n.e));
});
test("primera vez con datos en los dos lados: se suman", () => {
  const r = unir3(null, d({ xp: 30, metas: [meta({ id: "a" })], lecciones: [1] }), d({ xp: 20, metas: [meta({ id: "b" })], lecciones: [2] }));
  assert.equal(r.e.xp, 30); assert.equal(r.e.metas.length, 2); assert.deepEqual(r.e.lecciones, [1, 2]);
});

test("el link /pt arranca en portugués solo para quien entra por primera vez", async () => {
  const { conIdioma, vacio } = await import("../src/lib/estado.js");
  const nuevo = { e: vacio(), movs: [] }, usa = { e: { ...vacio(), ts: 5, nombre: "Ana" }, movs: [] };
  assert.deepEqual([conIdioma(nuevo, "/pt").e.lang, conIdioma(nuevo, "/pt/").e.moneda], ["pt", "BRL"]);
  assert.equal(conIdioma(nuevo, "/").e.lang, "es");
  assert.equal(conIdioma(usa, "/pt").e.lang, "es");
});
