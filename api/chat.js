// api/chat.js: responde el Coach. La API key y las instrucciones viven acá, no en el navegador.
import { instrucciones } from "../src/lib/coach.js";
import { CLAVE_PUBLICA, NUBE } from "../src/lib/nube-config.js";
import { mismoOrigen, permitido } from "./_limite.js";

const MODELO = "claude-sonnet-5-5";
const MAX_TOKENS = 2000;

export function leerCharla(body) {
  // Versión anterior de la app (todavía cacheada en algunos teléfonos): { messages: [{ role, content }] }
  const l = Array.isArray(body.charla) ? body.charla : Array.isArray(body.messages) ? body.messages.slice(-1) : [];
  const c = l.slice(-12).filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim()).map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
  while (c.length && c[0].role !== "user") c.shift();
  return c.length && c[c.length - 1].role === "user" && JSON.stringify(c).length <= 24000 ? c : null;
}

// Con cuenta, el cupo lo lleva la base con la sesión de la propia persona. Si la base no contesta, el Coach responde igual.
async function cuenta(funcion, sesion, datos = {}) {
  try {
    const r = await fetch(NUBE + "/rest/v1/rpc/" + funcion, { method: "POST", headers: { "Content-Type": "application/json", apikey: CLAVE_PUBLICA, Authorization: sesion }, body: JSON.stringify(datos), signal: AbortSignal.timeout(5000) });
    return r.ok ? await r.json() : { rechazada: r.status === 401 || r.status === 403 };
  } catch { return {}; }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (req.method === "GET") return res.status(200).json({ ok: Boolean(apiKey) });
  if (req.method !== "POST") return res.status(405).json({ error: "metodo_no_permitido" });
  if (!apiKey) return res.status(500).json({ error: "servidor_sin_configurar" });
  if (!mismoOrigen(req)) return res.status(403).json({ error: "origen_no_permitido" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  const charla = body && leerCharla(body);
  if (!charla) return res.status(400).json({ error: "pedido_invalido" });

  const sesion = /^Bearer [\w.-]{20,4000}$/.test(req.headers.authorization || "") ? req.headers.authorization : "";
  // Un aula o una oficina sale a internet con una sola dirección: con cuenta, el freno fino es por persona.
  if (!permitido(req, sesion ? 150 : 12, 60000) || (sesion && !permitido(req, 12, 60000, sesion))) return res.status(429).json({ error: "muchas_preguntas" });
  if (sesion) {
    const c = await cuenta("mi_cuenta", sesion);
    if (c.rechazada) return res.status(401).json({ error: "sesion" });
    if (c.coach >= c.tope) return res.status(429).json({ error: "sin_cupo", cuenta: c });
  }

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODELO, max_tokens: MAX_TOKENS, system: instrucciones(body.lang === "pt" ? "pt" : "es", String(body.resumen || "").slice(0, 3000)), messages: charla }),
      signal: AbortSignal.timeout(45000),
    });
    const data = await r.json();
    if (!r.ok) { console.error("Error de la API:", r.status, data && data.error && data.error.type); return res.status(502).json({ error: "sin_respuesta" }); }
    const texto = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n\n").trim();
    if (!texto) return res.status(502).json({ error: "sin_respuesta" });
    const u = data.usage || {}, [c] = sesion ? await Promise.all([cuenta("coach_sumar", sesion), cuenta("coach_tokens", sesion, { p_entrada: u.input_tokens || 0, p_salida: u.output_tokens || 0 })]) : [null];
    return res.status(200).json({ content: [{ type: "text", text: texto }], ...(c && c.tope ? { cuenta: c } : {}) });
  } catch (e) {
    console.error("Error en /api/chat:", e && e.name);
    return res.status(502).json({ error: "sin_respuesta" });
  }
}
