// api/generar-codigo.js: solo para el dueño de Hendy. Se usa desde https://hendy.lat/codigos.html
// La clave viaja en el cuerpo del pedido, nunca en la dirección (quedaría en el historial y en los registros).
// El código va firmado con ADMIN_CLAVE (variable de Vercel) y api/activar.js comprueba la firma.
// Vale 3 días para canjearse; al canjearlo activa 30 días de Pro.

import crypto from "node:crypto";
import { mismoOrigen, permitido } from "./_limite.js";

const VALIDEZ_DIAS = 3;
const MS_DIA = 86400000;

function firmar(payload, secreto) {
  return crypto.createHmac("sha256", secreto).update(payload).digest("hex").slice(0, 8).toUpperCase();
}

function igual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") return res.status(405).json({ error: "metodo_no_permitido" });
  if (!mismoOrigen(req)) return res.status(403).json({ error: "origen_no_permitido" });
  if (!permitido({ headers: { "x-real-ip": "gen-" + (req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "") } }, 10, 600000)) return res.status(429).json({ error: "muchos_intentos" });

  const secreto = process.env.ADMIN_CLAVE;
  if (!secreto || secreto.length < 12) {
    return res.status(500).json({
      error: "Falta ADMIN_CLAVE en Vercel (mínimo 12 caracteres)",
    });
  }

  const clave = String((req.body && req.body.clave) || "");
  if (!clave || !igual(clave, secreto)) {
    return res.status(401).json({ error: "No autorizado" });
  }

  const dia = Math.floor(Date.now() / MS_DIA).toString(36).toUpperCase().padStart(4, "0");
  const azar = crypto.randomBytes(2).toString("hex").toUpperCase(); // 4 caracteres
  const payload = dia + azar; // 8 caracteres
  const raw = payload + firmar(payload, secreto); // 16 caracteres
  const codigo = "HND-" + raw.match(/.{4}/g).join("-");

  return res.status(200).json({
    codigo,
    canjeable_hasta: new Date(Date.now() + VALIDEZ_DIAS * MS_DIA).toISOString(),
    dias_de_pro: 30,
  });
}
