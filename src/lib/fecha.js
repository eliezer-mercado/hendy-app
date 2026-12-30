// Fechas SIEMPRE en hora local. (toISOString() usa UTC: en Paraguay, un gasto de las 21:30 caía al día siguiente.)
const p = (n) => String(n).padStart(2, "0");
export const iso = (d = new Date()) => d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
export const deIso = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d || 1); };
export const mesDe = (s) => s.slice(0, 7);
export const sumarDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
export const sumarMeses = (mes, n) => { const [a, m] = mes.split("-").map(Number); return iso(new Date(a, m - 1 + n, 1)).slice(0, 7); };
export const lunesDe = (s) => sumarDias(s, -((deIso(s).getDay() + 6) % 7));
export const diasDelMes = (mes) => { const [a, m] = mes.split("-").map(Number); return new Date(a, m, 0).getDate(); };
const MESES = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  pt: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
};
export const nombreMes = (mes, lang) => MESES[lang][Number(mes.slice(5, 7)) - 1];
export const fechaCorta = (s) => s.slice(8, 10) + "/" + s.slice(5, 7);
export function diaRelativo(s, lang, hoy = iso()) {
  if (s === hoy) return lang === "pt" ? "Hoje" : "Hoy";
  if (s === sumarDias(hoy, -1)) return lang === "pt" ? "Ontem" : "Ayer";
  return Number(s.slice(8, 10)) + " de " + nombreMes(s, lang);
}
// Aviso mensual el día antes del vencimiento: el primero que cae después de hoy y la regla para repetirlo.
// Si vence el 1, avisa el último día del mes anterior; si vence el 31, el anteúltimo.
export function avisoPrevio(dia, hoy, primerVence) {
  const previo = dia - 1, dos = (n) => String(n).padStart(2, "0");
  const regla = "FREQ=MONTHLY;BYMONTHDAY=" + (dia === 1 ? "-1" : dia === 31 ? "-2" : previo <= 28 ? previo : "28,29;BYSETPOS=-1");
  for (let i = 0; ; i++) {
    const mes = sumarMeses(mesDe(primerVence), i), tope = diasDelMes(mes);
    const fecha = dia === 1 ? sumarDias(mes + "-01", -1) : mes + "-" + dos(dia === 31 ? tope - 1 : Math.min(previo, tope));
    if (fecha > hoy) return { dia: fecha, regla };
  }
}
