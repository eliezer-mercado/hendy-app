// Montos y números tal como se escriben en la región: punto para miles, coma para decimales.
export const MONEDAS = {
  PYG: { simbolo: "G", dec: 0, nombre: "Guaraní", locale: "es-PY", paso: 1000 },
  BRL: { simbolo: "R$", dec: 2, nombre: "Real", locale: "pt-BR", paso: 1 },
  ARS: { simbolo: "$", dec: 2, nombre: "Peso argentino", locale: "es-AR", paso: 100 },
  UYU: { simbolo: "$U", dec: 2, nombre: "Peso uruguayo", locale: "es-UY", paso: 10 },
  USD: { simbolo: "US$", dec: 2, nombre: "Dólar", locale: "es-PY", paso: 1 },
};

const agrupar = (entero) => entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export function numero(n, dec = 0) {
  const [e, d] = Math.abs(Number(n) || 0).toFixed(dec).split(".");
  const limpio = d && Number(d) > 0 ? "," + d : "";
  const signo = n < 0 && (Number(e) || limpio) ? "−" : "";
  return signo + agrupar(e) + limpio;
}

export function plata(n, moneda = "PYG") {
  const m = MONEDAS[moneda] || MONEDAS.PYG;
  const txt = numero(n, m.dec);
  return txt.startsWith("−") ? "−" + m.simbolo + "\u00a0" + txt.slice(1) : m.simbolo + "\u00a0" + txt;
}

// "1.234,56" -> 1234.56 · "24,5" y "24.5" -> 24.5 · con dec = 0, "50.000" -> 50000
export function leer(texto, dec = 0) {
  let s = String(texto ?? "").replace(/[^\d.,]/g, "");
  if (!s) return 0;
  if (dec === 0) return parseInt(s.split(",")[0].replace(/\./g, ""), 10) || 0;
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".").replace(/,/g, "");
  else if (!/^\d+\.\d{1,2}$/.test(s)) s = s.replace(/\./g, "");
  const n = parseFloat(s);
  return Number.isFinite(n) ? Math.round(n * 10 ** dec) / 10 ** dec : 0;
}

// Da formato mientras se escribe, sin comerse la coma decimal.
export function alEscribir(texto, dec = 0) {
  let s = String(texto).replace(/[^\d.,]/g, "");
  if (dec === 0) return agrupar(s.replace(/[.,]/g, "").replace(/^0+(?=\d)/, ""));
  if (!s.includes(",") && /^\d+\.\d{0,2}$/.test(s)) s = s.replace(".", ",");
  const [e, ...r] = s.replace(/\./g, "").split(",");
  const entero = agrupar(e.replace(/^0+(?=\d)/, ""));
  return r.length ? (entero || "0") + "," + r.join("").slice(0, dec) : entero;
}

// Cuántas unidades de moneda `a` vale una de `de`. Las cotizaciones guardadas están en guaraníes por unidad.
export const TASAS_REF = { USD: 6243, BRL: 1103, fecha: "2026-12-23" };
export function cambio(tasas, de, a) {
  const g = { ...TASAS_REF, ...(tasas || {}), PYG: 1 };
  return g[de] > 0 && g[a] > 0 ? g[de] / g[a] : 0;
}
export const redondear = (n, moneda) => { const k = 10 ** (MONEDAS[moneda] || MONEDAS.PYG).dec; return Math.round(n * k) / k; };

// De un monto por mes al de cada semana (12 meses = 52 semanas), redondeado hacia arriba para que la meta llegue igual.
export function porSemana(mes, moneda = "PYG") {
  const p = (MONEDAS[moneda] || MONEDAS.PYG).paso;
  return Math.ceil((mes * 12) / 52 / p - 1e-9) * p || 0;
}
