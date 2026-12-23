import test from "node:test";
import assert from "node:assert/strict";
import chat, { leerCharla } from "../api/chat.js";
import { calcular } from "../api/cotizacion.js";
import generar from "../api/generar-codigo.js";
import activar from "../api/activar.js";
const res = () => { const r = { h: {}, setHeader: (k, v) => (r.h[k] = v), status: (s) => ((r.s = s), r), json: (b) => ((r.b = b), r) }; return r; };
test("el Coach rechaza otras webs y pedidos vacíos, y no filtra la key", async () => {
  process.env.ANTHROPIC_API_KEY = "x";
  let r = res(); await chat({ method: "POST", headers: { origin: "https://otra.com", host: "hendy.lat" }, body: {} }, r); assert.equal(r.s, 403);
  r = res(); await chat({ method: "POST", headers: { origin: "https://hendy.lat", host: "hendy.lat" }, body: { charla: [] } }, r); assert.equal(r.s, 400);
  r = res(); await chat({ method: "GET", headers: {} }, r); assert.deepEqual(r.b, { ok: true });
  assert.equal(leerCharla({ charla: [{ role: "system", content: "x" }] }), null);
  assert.equal(leerCharla({ messages: [{ role: "user", content: "hola" }] }).length, 1);
});
test("cotización: guaraníes por real a partir del dólar", () => { assert.deepEqual(calcular({ rates: { PYG: 5900, BRL: 5 }, time_last_update_unix: 0 }), { USD: 5900, BRL: 1180, fecha: "1970-01-01" }); assert.equal(calcular({}), null); });
test("un código generado se activa y uno alterado no", async () => {
  process.env.ADMIN_CLAVE = "clave-de-prueba-123";
  let r = res(); const g = { method: "POST", headers: { origin: "https://hendy.lat", host: "hendy.lat" }, body: { clave: "clave-de-prueba-123" } };
  generar({ ...g, body: { clave: "otra" } }, r); assert.equal(r.s, 401); r = res(); generar({ ...g, method: "GET", query: { clave: "clave-de-prueba-123" } }, r); assert.equal(r.s, 405);
  r = res(); generar(g, r); const c = r.b.codigo;
  r = res(); activar({ method: "POST", headers: {}, body: { codigo: c } }, r); assert.equal(r.s, 200); assert.ok(r.b.hasta > Date.now());
  r = res(); activar({ method: "POST", headers: {}, body: { codigo: c.slice(0, -1) + (c.endsWith("A") ? "B" : "A") } }, r); assert.equal(r.s, 400);
});
