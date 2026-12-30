import test from "node:test";
import assert from "node:assert/strict";
import { costoIA, esDeGrupo, informeTexto } from "../src/lib/grupos.js";
const i = { nombre: "Coop", tipo: "cooperativa", mes: "2027-03", parcial: false, corte: "2027-03-31", registrados: 80, diagnosticos: 60, activos: 40, semanas: [{ lunes: "2027-03-01", en_curso: false, n: 32 }, { lunes: "2027-03-08", en_curso: false, n: null }], dia30: { de: 50, n: 20 }, dia60: { de: null, n: null }, secciones: { inicio: 40, gastos: 30, plan: null, academia: 12, coach: null } };
test("el código de una organización no se confunde con uno individual", () => { assert.ok(esDeGrupo("tat-0a1b2-c3d4e")); assert.ok(!esDeGrupo("HND-AAAA-BBBB-CCCC-DDDD")); assert.ok(!esDeGrupo("")); });
test("informe: totales con porcentaje, y lo chico no se muestra", () => {
  const x = informeTexto(i);
  for (const s of ["Personas registradas: 80", "diagnóstico: 60 (75%)", "30 días: 20 de 50 (40%)", "60 días: todavía no hay 10", "Semana del 8/3: menos de 10", "Coach: menos de 10", "marzo de 2027", "Lic. Eliezer Mercado"]) assert.ok(x.includes(s), s);
  assert.ok(!/null|undefined|NaN/.test(x));
  const p = informeTexto({ nombre: "A", tipo: "empresa", mes: "2027-03", corte: "2027-03-31", registrados: null, pocos: true }); assert.ok(p.includes("menos de 10 personas")); assert.ok(!p.includes("%"));
});
test("costo de la IA", () => assert.equal(costoIA(1e6, 1e6), 12));
