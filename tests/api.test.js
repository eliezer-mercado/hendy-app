import test from "node:test";
import assert from "node:assert/strict";
import chat, { leerCharla } from "../api/chat.js";
import { calcular } from "../api/cotizacion.js";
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
test("con cuenta, el Coach respeta el cupo de la base y solo descuenta si respondió", async () => {
  const real = globalThis.fetch, pedidos = []; let usadas = 4, ia = true;
  globalThis.fetch = async (u) => { pedidos.push(String(u).split("/").pop()); const ok = (b) => ({ ok: true, status: 200, json: async () => b });
    if (u.endsWith("mi_cuenta")) return ok({ coach: usadas, tope: 5 }); if (u.endsWith("coach_sumar")) return ok({ coach: ++usadas, tope: 5 });
    return ia ? ok({ content: [{ type: "text", text: "hola" }] }) : { ok: false, status: 500, json: async () => ({}) }; };
  const g = { method: "POST", headers: { origin: "https://hendy.lat", host: "hendy.lat", "x-real-ip": "9", authorization: "Bearer aaaaaaaaaaaaaaaaaaaaaaaa" }, body: { charla: [{ role: "user", content: "hola" }] } };
  ia = false; let r = res(); await chat(g, r); assert.equal(r.s, 502); assert.equal(usadas, 4); ia = true;
  r = res(); await chat(g, r); assert.equal(r.s, 200); assert.equal(r.b.cuenta.coach, 5);
  pedidos.length = 0; r = res(); await chat(g, r); assert.equal(r.s, 429); assert.deepEqual(pedidos, ["mi_cuenta"]); globalThis.fetch = real;
});
