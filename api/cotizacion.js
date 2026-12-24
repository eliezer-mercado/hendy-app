// api/cotizacion.js: guaraníes por dólar y por real, una vez por día. Fuente: ExchangeRate-API (pide atribución, está en la pantalla).
export function calcular(d) {
  const g = d && d.rates && d.rates.PYG, b = d && d.rates && d.rates.BRL;
  if (!(g > 0 && b > 0)) return null;
  const f = new Date((d.time_last_update_unix || 0) * 1000);
  const de = (m) => (d.rates[m] > 0 ? { [m]: Math.round((g / d.rates[m]) * 100) / 100 } : {});
  return { USD: Math.round(g), BRL: Math.round(g / b), ...de("ARS"), ...de("UYU"), fecha: f.toISOString().slice(0, 10) };
}
export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "metodo_no_permitido" });
  try {
    const c = calcular(await (await fetch("https://open.er-api.com/v6/latest/USD", { signal: AbortSignal.timeout(8000) })).json());
    if (!c) throw new Error("sin datos");
    res.setHeader("Cache-Control", "public, s-maxage=43200, stale-while-revalidate=86400");
    return res.status(200).json(c);
  } catch { res.setHeader("Cache-Control", "no-store"); return res.status(502).json({ error: "sin_cotizacion" }); }
}
