// Freno simple por IP, en memoria. Corta abusos rápidos, pero cada instancia de Vercel cuenta por su lado:
// para un tope firme hace falta un almacén compartido (Upstash/Vercel KV).
const golpes = new Map();
export function permitido(req, max, ventanaMs, clave = "", ahora = Date.now()) {
  const ip = clave || String(req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "?").split(",")[0].trim();
  if (golpes.size > 5000) golpes.clear();
  const l = (golpes.get(ip) || []).filter((t) => ahora - t < ventanaMs);
  if (l.length >= max) return false;
  l.push(ahora); golpes.set(ip, l);
  return true;
}
// Solo se atienden pedidos hechos desde la propia app. No reemplaza a un inicio de sesión: frena el uso casual desde otras webs.
export function mismoOrigen(req) {
  const o = req.headers.origin;
  if (!o) return false;
  try { return new URL(o).host === req.headers.host; } catch { return false; }
}
