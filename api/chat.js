// api/chat.js: responde el Coach. La API key y las instrucciones viven acá, no en el navegador.
import { instrucciones } from "../src/lib/coach.js";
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

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (req.method === "GET") return res.status(200).json({ ok: Boolean(apiKey) });
  if (req.method !== "POST") return res.status(405).json({ error: "metodo_no_permitido" });
  if (!apiKey) return res.status(500).json({ error: "servidor_sin_configurar" });
  if (!mismoOrigen(req)) return res.status(403).json({ error: "origen_no_permitido" });
  if (!permitido(req, 12, 60000)) return res.status(429).json({ error: "muchas_preguntas" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  const charla = body && leerCharla(body);
  if (!charla) return res.status(400).json({ error: "pedido_invalido" });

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
    return res.status(200).json({ content: [{ type: "text", text: texto }] });
  } catch (e) {
    console.error("Error en /api/chat:", e && e.name);
    return res.status(502).json({ error: "sin_respuesta" });
  }
}
