// Toda la matemática de Tataí. Funciones puras, con pruebas en tests/calculos.test.js
import { CATEGORIAS, cat } from "../data/categorias.js";
import { LECCIONES } from "../data/lecciones.js";
import { TEMAS } from "../data/meses.js";
import { deIso, iso, mesDe, diasDelMes, lunesDe, sumarDias, sumarMeses } from "./fecha.js";

const suma = (l, f = (x) => x.monto) => l.reduce((s, x) => s + (f(x) || 0), 0);
const entre = (n, a, b) => Math.min(b, Math.max(a, n));

export const ahorradoEn = (meta) => (meta.base || 0) + suma(meta.aportes || [], (a) => a.m);
export const vivos = (movs) => movs.filter((m) => !m.del);

export const esAparte = (m) => m.aparte ?? m.cat !== "sueldo";

// Una deuda puede empezar a pagarse más adelante: desde es el mes ("2027-01") de la primera cuota.
export const empezo = (d, mes) => !d.desde || d.desde <= mes;
export function proximaCuota(d, hoy = iso()) {
  if (!(d.dia > 0)) return "";
  const act = mesDe(hoy), mes = !empezo(d, act) ? d.desde : d.ultPago === act ? sumarMeses(act, 1) : act;
  return mes + "-" + String(Math.min(d.dia, diasDelMes(mes))).padStart(2, "0");
}
// Gastos fijos del mes y cuotas con día de pago. Un fijo está pagado si hay un movimiento suyo este mes, o si se marcó a mano.
export function vencimientos(e, movs, hoy = iso()) {
  const mes = mesDe(hoy), tope = diasDelMes(mes), pagos = new Set(vivos(movs).filter((m) => m.fijo && mesDe(m.fecha) === mes).map((m) => m.fijo));
  const de = (x, tipo, resto) => { const dia = Math.min(x.dia, tope); return { id: x.id, tipo, nombre: x.nombre, dia, fecha: mes + "-" + String(dia).padStart(2, "0"), faltan: dia - Number(hoy.slice(8, 10)), origen: x, ...resto }; };
  return [
    ...(e.fijos || []).map((f) => de(f, "fijo", { monto: f.monto, cat: f.cat, pagado: pagos.has(f.id) || f.listo === mes })),
    ...e.deudas.filter((d) => d.dia > 0 && empezo(d, mes) && (d.saldo > 0 || d.ultPago === mes)).map((d) => de(d, "deuda", { monto: d.saldo > 0 ? Math.min(d.min, d.saldo) : d.min, cat: "deudas", pagado: d.ultPago === mes })),
  ].sort((a, b) => a.pagado - b.pagado || a.dia - b.dia);
}

// Las 4 partes más grandes y "resto". Los porcentajes son enteros y siempre suman 100.
export function reparto(porId, tope = 4) {
  const todas = Object.entries(porId).filter(([, x]) => x > 0).sort((a, b) => b[1] - a[1]).map(([id, x]) => ({ id, x }));
  const total = todas.reduce((s, p) => s + p.x, 0);
  const partes = todas.length > tope + 1 ? [...todas.slice(0, tope), { id: "resto", x: todas.slice(tope).reduce((s, p) => s + p.x, 0), n: todas.length - tope }] : todas;
  partes.forEach((p) => { p.f = p.x / total; p.pct = Math.floor(p.f * 100); });
  let falta = 100 - partes.reduce((s, p) => s + p.pct, 0);
  [...partes].sort((a, b) => b.f * 100 - b.pct - (a.f * 100 - a.pct)).forEach((p) => { if (falta-- > 0) p.pct++; });
  return { total, partes };
}
// De dónde vino la plata que ya entró. Lo que se espera y no llegó va aparte, en porEntrar.
export function fuentes(movs, mes) {
  const por = {}; vivos(movs).forEach((m) => { if (m.tipo === "i" && mesDe(m.fecha) === mes) por[m.cat] = (por[m.cat] || 0) + m.monto; });
  return por;
}
export const porEntrar = (r) => Math.max(0, r.ingreso - r.entro - r.adelantado);
export const neto = (movs) => suma(vivos(movs), (m) => (m.tipo === "i" ? m.monto : -m.monto));
// Toda la plata que la persona dijo tener un día. Lo de días anteriores ya estaba en ese número; de ese mismo día cuenta solo lo que cambie después.
// Lo que pasa a una meta sale de esta plata, y lo que retira vuelve. guardado es lo que ya había ido a metas ese mismo día.
const aMetas = (metas, f) => suma(metas, (g) => suma((g.aportes || []).filter((a) => f(a.f)), (a) => a.m));
export const contar = (movs, n, hoy = iso(), extra = 0, metas = []) => ({ n, dia: neto(movs.filter((m) => m.fecha === hoy)) + extra, guardado: aMetas(metas, (f) => f === hoy), fecha: hoy, visto: hoy });
export function esperado(c, movs, metas = []) {
  const eseDia = aMetas(metas, (f) => f === c.fecha);
  return c.n + neto(movs.filter((m) => m.fecha >= c.fecha)) - c.dia - aMetas(metas, (f) => f > c.fecha) - (eseDia - (c.guardado ?? eseDia));
}
// Unos guaraníes de diferencia no importan: se da por bueno hasta 1.000 (o 1 en monedas con centavos).
export function cuadra(debe, real, dec = 0) { const k = 10 ** dec, dif = Math.round((real - debe) * k) / k; return { dif, bien: Math.abs(dif) <= (dec ? 1 : 1000) }; }
// Mientras falta cobrar, el día se calcula con la plata que la persona dijo tener, más y menos lo que anotó después.
export function enMano(e, movs, r, hoy = iso()) {
  const c = e.caja;
  if (!c || !c.cobro || c.cobro <= hoy || porEntrar(r) <= 0) return null;
  const tiene = e.cuenta ? esperado(e.cuenta, movs, e.metas) : c.n + neto(movs) - c.neto, mes = mesDe(c.cobro), diaCobro = Number(c.cobro.slice(8, 10));
  const antes = vencimientos(e, movs, hoy).filter((v) => !v.pagado && v.fecha < c.cobro);
  const otros = mes > mesDe(hoy) ? [...(e.fijos || []).map((f) => ({ dia: f.dia, monto: f.monto })), ...e.deudas.filter((d) => d.dia > 0 && d.saldo > 0 && empezo(d, mes)).map((d) => ({ dia: d.dia, monto: Math.min(d.min, d.saldo) }))].filter((x) => x.dia < diaCobro) : [];
  const reservado = suma(antes) + suma(otros), libre = tiene - reservado, dias = Math.round((deIso(c.cobro) - deIso(hoy)) / 864e5);
  return { tiene, reservado, libre, dias, cobro: c.cobro, hoyQueda: Math.max(0, (libre + r.gastadoHoy) / dias) - r.gastadoHoy, desdeManana: dias > 1 ? Math.max(0, libre / (dias - 1)) : 0 };
}

export function resumenMes(e, movs, hoy = iso(), mes = mesDe(hoy)) {
  const delMes = vivos(movs).filter((m) => mesDe(m.fecha) === mes);
  const gastos = delMes.filter((m) => m.tipo === "g");
  const gastado = suma(gastos);
  // Lo que ya estaba en la estimación (el sueldo) no se cuenta dos veces; lo que entra aparte siempre suma.
  const ingresos = delMes.filter((m) => m.tipo === "i");
  const entro = suma(ingresos);
  const aparte = suma(ingresos.filter(esAparte));
  const fijoMes = Math.max(e.ingreso || 0, entro - aparte);
  const ingreso = fijoMes + aparte;
  // El sueldo que llega en los últimos 7 días de un mes es para vivir el siguiente: ese mes ya no falta cobrarlo.
  const antes = sumarMeses(mes, -1), corte = antes + "-" + String(diasDelMes(antes) - 6).padStart(2, "0");
  const adelantado = Math.min(e.ingreso || 0, suma(vivos(movs).filter((m) => m.tipo === "i" && m.cat === "sueldo" && !esAparte(m) && mesDe(m.fecha) === antes && m.fecha >= corte)));
  const apartar = Math.round((ingreso * (e.ahorroPct ?? 10)) / 100);
  const presupuesto = ingreso - apartar;
  const esActual = mes === mesDe(hoy);
  const dias = diasDelMes(mes);
  const dia = esActual ? Number(hoy.slice(8, 10)) : dias;
  const porCat = {};
  gastos.forEach((g) => (porCat[g.cat] = (porCat[g.cat] || 0) + g.monto));

  // Proyección: lo variable sigue al ritmo actual; lo fijo no se multiplica, solo se completa hasta su límite.
  const limites = e.limites || {};
  // En las categorías donde cargaste gastos fijos se reserva justo lo que falta pagar; en las demás, lo que queda del límite.
  const venc = esActual ? vencimientos(e, movs, hoy) : [], falta = {}, conFijos = new Set(venc.map((v) => v.cat));
  venc.forEach((v) => { if (!v.pagado) falta[v.cat] = (falta[v.cat] || 0) + v.monto; });
  const pagadoFijo = {};
  if (esActual) gastos.forEach((g) => { if (g.fijo) pagadoFijo[g.cat] = (pagadoFijo[g.cat] || 0) + g.monto; });
  const reserva = (c, x) => (conFijos.has(c.id) ? falta[c.id] || 0 : c.tipo === "fijo" ? Math.max(0, (limites[c.id] || 0) - x) : 0);
  let fijo = 0, variable = 0;
  CATEGORIAS.forEach((c) => {
    const x = porCat[c.id] || 0;
    if (c.tipo === "fijo") fijo += esActual ? x + reserva(c, x) : x;
    else { const p = pagadoFijo[c.id] || 0; variable += x - p; fijo += p + (esActual ? reserva(c, x) : 0); }
  });
  // Los primeros días casi no hay datos: se divide por al menos 5 para no asustar por una compra grande.
  const proyeccion = esActual ? Math.max(gastado, fijo + variable + (variable / Math.max(dia, 5)) * (dias - dia)) : gastado;

  // El cupo del día es para gastos variables: pagar el alquiler hoy no te deja sin plata para hoy.
  const gastadoHoy = suma(gastos.filter((g) => g.fecha === hoy && !g.fijo && cat(g.cat).tipo !== "fijo"));
  const queda = presupuesto - gastado;
  const fijoPendiente = esActual ? suma(CATEGORIAS, (c) => reserva(c, porCat[c.id] || 0)) : 0;
  const diasQuedan = dias - dia + 1;
  const cupoDia = Math.max(0, (queda - fijoPendiente + gastadoHoy) / diasQuedan);
  // Si hoy ya se usó el cupo, lo útil es saber cuánto queda por día desde mañana.
  const libre = queda - fijoPendiente;
  const desdeManana = diasQuedan > 1 ? Math.max(0, libre / (diasQuedan - 1)) : 0;
  const ritmo = presupuesto > 0 ? proyeccion / presupuesto : null;
  const estado = ritmo === null ? "sin" : queda < 0 || libre < 0 || ritmo > 1.05 ? "fuego" : ritmo > 0.92 ? "tibio" : "calma";
  return { mes, gastos, gastado, entro, adelantado, aparte, fijoMes, libre, desdeManana, ingreso, apartar, presupuesto, porCat, proyeccion, gastadoHoy, queda, fijoPendiente, diasQuedan, dia, dias, cupoDia, hoyQueda: cupoDia - gastadoHoy, ritmo, estado, esActual };
}

export function acumulado(r) {
  const v = Array(r.dia).fill(0);
  r.gastos.forEach((g) => { const d = Number(g.fecha.slice(8, 10)) - 1; if (d < v.length) v[d] += g.monto; });
  let s = 0;
  return v.map((x) => (s += x));
}

// Lo que te deben, lo más atrasado primero.
export function cobros(e, hoy = iso()) {
  const lista = (e.cobros || []).filter((c) => c.saldo > 0).map((c) => ({ ...c, atraso: c.fecha ? Math.round((deIso(hoy) - deIso(c.fecha)) / 864e5) : 0 })).sort((a, b) => b.atraso - a.atraso || b.saldo - a.saldo);
  return { lista, total: suma(lista, (c) => c.saldo), vencido: suma(lista.filter((c) => c.atraso > 0), (c) => c.saldo) };
}
// Un sueldo de otro mes que llega tarde se suma aparte: no reemplaza al de este mes.
export const movCobro = (c, monto, hoy) => ({ tipo: "i", monto, cat: { sueldo: "sueldo", cliente: "negocio" }[c.clase] || "otro_i", fecha: hoy, nota: c.quien, aparte: c.clase !== "sueldo" || (!!c.fecha && mesDe(c.fecha) < mesDe(hoy)), cobro: c.id });

// Lección semanal: se gana anotando gastos en 3 días distintos de la misma semana (lunes a domingo).
export const DIAS_PREMIO = 3;
export const GRATIS = 5;
export function anotarDia(e, hoy) {
  const diasGasto = e.diasGasto.includes(hoy) ? e.diasGasto : [...e.diasGasto, hoy].slice(-60);
  const l = lunesDe(hoy), n = diasGasto.filter((d) => lunesDe(d) === l).length;
  const gana = n >= DIAS_PREMIO && !e.premios.includes(l);
  return { diasGasto, premios: gana ? [...e.premios, l] : e.premios, gana };
}
export function semana(e, hoy) { const l = lunesDe(hoy); return { n: e.diasGasto.filter((d) => lunesDe(d) === l).length, ganada: e.premios.includes(l) }; }
export const abiertas = (e) => Math.min(21, GRATIS + e.premios.length);
// Las de base van del 1 al 21. Del tema de cada mes, Pro abre las 4 y el plan gratis elige una mientras dura ese mes.
export const BASE = 21;
export const deBase = (e) => e.lecciones.filter((id) => id <= BASE).length;
export const leccionAbierta = (e, id, pro) => pro || e.lecciones.includes(id) || (id > BASE ? Object.values(e.elegidas || {}).includes(id) : id <= abiertas(e));
export const temas = (hoy = iso()) => TEMAS.filter((x) => x.mes <= mesDe(hoy)).sort((a, b) => (a.mes < b.mes ? 1 : -1));
export const temaDe = (mes) => TEMAS.find((x) => x.mes === mes);
export const lecciones = (hoy = iso()) => [...(temas(hoy)[0]?.mes === mesDe(hoy) ? temas(hoy)[0].lecciones : []), ...LECCIONES, ...temas(hoy).filter((x) => x.mes !== mesDe(hoy)).flatMap((x) => x.lecciones)];
export const proximaLeccion = (e, hoy, pro) => lecciones(hoy).find((l) => !e.lecciones.includes(l.id) && leccionAbierta(e, l.id, pro));

// Cierre de un mes ya terminado.
export function cierre(e, movs, mes, hoy = iso()) {
  const r = resumenMes(e, movs, hoy, mes), a = resumenMes(e, movs, hoy, sumarMeses(mes, -1));
  const top = Object.entries(r.porCat).map(([id, x]) => ({ id, x, antes: a.porCat[id] || 0, limite: (e.limites || {})[id] || 0 })).sort((p, q) => q.x - p.x);
  return { ...r, top, sobro: r.ingreso - r.gastado, antes: a.gastado, anotados: new Set(r.gastos.map((g) => g.fecha)).size, vale: r.gastos.length >= 5 };
}

export const limitesSugeridos = (presupuesto, redondeo = 1) =>
  Object.fromEntries(CATEGORIAS.map((c) => [c.id, Math.round((presupuesto * c.pct) / 90 / redondeo) * redondeo]));

// Días seguidos con actividad real. Si hoy todavía no hubo, la racha de ayer sigue viva.
export function racha(dias, hoy = iso()) {
  const s = new Set(dias);
  let d = s.has(hoy) ? hoy : sumarDias(hoy, -1), n = 0;
  while (s.has(d)) { n++; d = sumarDias(d, -1); }
  return n;
}

// Interés simple mensual (tasa anual / 12) sobre saldo. orden: "avalancha" (tasa más alta) o "bola" (saldo más chico).
export function planDeudas(deudas, extra = 0, orden = "avalancha", hoy = "") {
  const ds = deudas.filter((d) => d.saldo > 0).map((d) => ({ ...d }));
  if (!ds.length) return null;
  const pago = suma(ds, (d) => d.min) + extra;
  const salida = [];
  let intereses = 0, mes = 0;
  // Mes 0: la cuota de este mes que todavía no se pagó, con su interés (igual que pagarCuota).
  if (hoy) ds.forEach((d) => {
    if (mesDe(proximaCuota(d, hoy)) !== mesDe(hoy)) return;
    const i = (d.saldo * (d.tasa || 0)) / 1200; intereses += i; d.saldo = Math.max(0, d.saldo + i - d.min);
    if (d.saldo <= 0.005) { d.saldo = 0; salida.push({ id: d.id, nombre: d.nombre, mes: 0 }); }
  });
  while (ds.some((d) => d.saldo > 0) && mes < 600) {
    mes++;
    const m = hoy && sumarMeses(mesDe(hoy), mes), ya = (d) => !m || empezo(d, m);
    let caja = extra + suma(ds, (d) => (ya(d) ? d.min : 0));
    ds.forEach((d) => { if (d.saldo > 0) { const i = (d.saldo * (d.tasa || 0)) / 1200; d.saldo += i; intereses += i; } });
    ds.forEach((d) => { if (d.saldo > 0 && ya(d)) { const x = Math.min(d.saldo, d.min, caja); d.saldo -= x; caja -= x; } });
    const cola = ds.filter((d) => d.saldo > 0.005 && ya(d)).sort((a, b) => (orden === "bola" ? a.saldo - b.saldo : (b.tasa || 0) - (a.tasa || 0) || a.saldo - b.saldo));
    for (const d of cola) { const x = Math.min(d.saldo, caja); d.saldo -= x; caja -= x; }
    ds.forEach((d) => { if (d.saldo <= 0.005 && !salida.some((s) => s.id === d.id)) { d.saldo = 0; salida.push({ id: d.id, nombre: d.nombre, mes }); } });
    if (mes === 599) return { nunca: true, pago };
  }
  return { meses: mes, intereses, salida, pago };
}

// Paga una cuota: suma el interés del mes (una sola vez por mes) y descuenta lo pagado. capital es lo que bajó el saldo.
export function pagarCuota(d, monto, mes, dec = 0) {
  const k = 10 ** dec, red = (n) => Math.round(n * k) / k;
  const interes = d.tasa > 0 && d.ultPago !== mes ? red((d.saldo * d.tasa) / 1200) : 0;
  const debe = red(d.saldo + interes), pago = Math.min(monto, debe), saldo = red(debe - pago);
  return { deuda: { ...d, saldo, ultPago: mes, ...(d.desde > mes ? { desde: sumarMeses(d.desde, 1) } : {}) }, interes, pago, debe, capital: red(d.saldo - saldo) };
}

export function credito(P, anual, n) {
  if (!(P > 0 && n > 0)) return null;
  const r = (anual || 0) / 1200;
  const cuota = r === 0 ? P / n : (P * r) / (1 - (1 + r) ** -n);
  return { cuota, total: cuota * n, intereses: cuota * n - P, efectiva: ((1 + r) ** 12 - 1) * 100 };
}

export function ahorro(P, anual, n) {
  if (!(P > 0 && n > 0)) return null;
  const r = (anual || 0) / 1200;
  const total = r === 0 ? P * n : (P * ((1 + r) ** n - 1)) / r;
  return { total, aportado: P * n, intereses: total - P * n };
}

export function avanceMeta(meta, hoy = iso()) {
  const tiene = ahorradoEn(meta);
  const falta = Math.max(0, meta.objetivo - tiene);
  let porMes = null;
  if (meta.fecha && falta > 0) {
    const [a, m] = meta.fecha.split("-").map(Number), [b, n] = hoy.split("-").map(Number);
    porMes = falta / Math.max(1, (a - b) * 12 + (m - n));
  }
  return { tiene, falta, pct: entre(Math.floor((tiene / meta.objetivo) * 100), 0, 100), porMes, vencida: !!meta.fecha && meta.fecha < hoy && falta > 0 };
}

// Lo que se aparta por mes se reparte entre las metas sin terminar. Dice si la fecha elegida es alcanzable y, si no, cuál sí.
export function ritmoMeta(meta, e, movs, hoy = iso()) {
  const a = avanceMeta(meta, hoy);
  const otras = e.metas.filter((m) => m.id !== meta.id && avanceMeta(m, hoy).falta > 0).length;
  const puede = resumenMes(e, movs, hoy).apartar / (otras + 1);
  const meses = a.falta > 0 && puede > 0 ? Math.ceil(a.falta / puede) : null;
  const mes = meses && meses <= 120 ? sumarMeses(mesDe(hoy), meses) : null;
  return { ...a, puede, meses, metas: otras + 1, esteMes: !!meta.fecha && mesDe(meta.fecha) === mesDe(hoy), alcanza: a.porMes === null || puede <= 0 || a.porMes <= puede * 1.05, posible: mes ? `${mes}-${String(diasDelMes(mes)).padStart(2, "0")}` : null };
}

const GASTO_Q = { hendy_total: 0.15, ajustado: 0.42, estable: 0.68, creciendo: 0.9 };
const DEUDA_Q = { deudas_criticas: 0.18, deudas_manejables: 0.5, deuda_chica: 0.75, sin_deudas: 1 };

// Puntaje de 0 a 100 en cinco partes. Mientras faltan datos reales, usa las respuestas del diagnóstico.
export function puntaje(e, movs, hoy = iso()) {
  const r = resumenMes(e, movs, hoy);
  const q = e.respuestas || {};
  const conGastos = r.ingreso > 0 && r.gastos.length >= 5;
  const fGasto = conGastos ? entre((1.25 - r.ritmo) / 0.35, 0, 1) : GASTO_Q[q.situacion] ?? 0.4;
  const guardado = suma(e.metas, ahorradoEn);
  const mensual = r.presupuesto > 0 ? r.presupuesto : 0;
  const fAhorro = mensual ? entre(guardado / (mensual * 3), 0, 1) : 0;
  const cuotas = suma(e.deudas, (d) => (d.saldo > 0 ? d.min : 0));
  const fDeuda = e.deudas.length ? (r.ingreso > 0 ? entre(1 - cuotas / r.ingreso / 0.4, 0, 1) : 0.4) : DEUDA_Q[q.deuda] ?? 0.5;
  const fAprende = Math.min(1, deBase(e) / BASE);
  const desde = sumarDias(hoy, -13);
  const fConst = entre(new Set(e.dias.filter((d) => d >= desde && d <= hoy)).size / 10, 0, 1);
  const partes = [
    { id: "gastos", max: 25, f: fGasto, real: conGastos },
    { id: "ahorro", max: 25, f: fAhorro, real: mensual > 0 },
    { id: "deudas", max: 20, f: fDeuda, real: e.deudas.length > 0 },
    { id: "aprende", max: 15, f: fAprende, real: true },
    { id: "constancia", max: 15, f: fConst, real: true },
  ].map((p) => ({ ...p, pts: Math.round(p.max * p.f) }));
  return { total: suma(partes, (p) => p.pts), partes };
}

export const NIVELES = [
  { min: 0, es: "En llamas", pt: "Em chamas" },
  { min: 20, es: "Organizándote", pt: "Se organizando" },
  { min: 40, es: "Ahorrando", pt: "Poupando" },
  { min: 60, es: "En control", pt: "No controle" },
  { min: 80, es: "Libre", pt: "Livre" },
];
export const nivel = (n) => [...NIVELES].reverse().find((x) => n >= x.min);

// Avisos basados en los movimientos reales, del más urgente al menos urgente.
export function avisos(e, movs, plata, lang, hoy = iso()) {
  const t = (a, b) => (lang === "pt" ? b : a);
  const r = resumenMes(e, movs, hoy);
  const out = [];
  const vencidos = vencimientos(e, movs, hoy).filter((v) => !v.pagado && v.faltan < 0);
  if (vencidos.length) out.push({ tono: "mal", txt: vencidos.length === 1 ? t(`${vencidos[0].nombre} venció el ${vencidos[0].dia} y sigue sin pagar.`, `${vencidos[0].nombre} venceu no dia ${vencidos[0].dia} e ainda não foi pago.`) : t(`Tenés ${vencidos.length} pagos vencidos por ${plata(suma(vencidos))}.`, `Você tem ${vencidos.length} pagamentos vencidos: ${plata(suma(vencidos))}.`) });
  const nom = (id) => cat(id)[lang];
  if (r.presupuesto > 0 && r.gastos.length >= 3 && r.proyeccion > r.presupuesto)
    out.push({ tono: "mal", txt: t(`A este ritmo cerrás el mes ${plata(r.proyeccion - r.presupuesto)} por encima de tu presupuesto.`, `Nesse ritmo você fecha o mês ${plata(r.proyeccion - r.presupuesto)} acima do orçamento.`) });
  Object.entries(r.porCat).forEach(([id, x]) => {
    const l = (e.limites || {})[id];
    if (l && x > l) out.push({ tono: "mal", txt: t(`${nom(id)}: te pasaste ${plata(x - l)} del límite.`, `${nom(id)}: passou ${plata(x - l)} do limite.`) });
    else if (l && x > l * 0.85 && cat(id).tipo === "variable") out.push({ tono: "ojo", txt: t(`${nom(id)}: te quedan ${plata(l - x)} para todo el mes.`, `${nom(id)}: restam ${plata(l - x)} para o mês todo.`) });
  });
  // Mismo tramo del mes anterior, para comparar igual con igual
  const antes = resumenMes(e, movs.filter((m) => Number(m.fecha.slice(8, 10)) <= r.dia), hoy, sumarMeses(r.mes, -1));
  const sube = Object.keys(r.porCat).map((id) => ({ id, d: r.porCat[id] - (antes.porCat[id] || 0), a: antes.porCat[id] || 0 })).filter((x) => x.a > 0 && x.d > x.a * 0.2 && cat(x.id).tipo === "variable").sort((a, b) => b.d - a.d)[0];
  if (sube) out.push({ tono: "ojo", txt: t(`${nom(sube.id)} va ${plata(sube.d)} arriba del mes pasado a esta misma altura.`, `${nom(sube.id)} está ${plata(sube.d)} acima do mês passado nesta mesma altura.`) });
  const chicos = r.presupuesto > 0 ? r.gastos.filter((g) => g.monto <= r.presupuesto * 0.01 && cat(g.cat).tipo === "variable") : [];
  if (chicos.length >= 6) out.push({ tono: "ojo", txt: t(`${chicos.length} gastos chicos ya suman ${plata(suma(chicos))} este mes.`, `${chicos.length} gastos pequenos já somam ${plata(suma(chicos))} neste mês.`) });
  if (r.estado === "calma" && r.gastos.length >= 5) out.push({ tono: "bien", txt: t(`Vas bien: a este ritmo te sobran ${plata(r.presupuesto - r.proyeccion)} además de tu ahorro.`, `Você está indo bem: nesse ritmo sobram ${plata(r.presupuesto - r.proyeccion)} além da sua poupança.`) });
  return out.slice(0, 4);
}
