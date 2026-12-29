// Estado de la app: se guarda en el dispositivo y, si la plataforma ofrece base de datos, también ahí.
import { iso } from "./fecha.js";

const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const CLAVE = "hendy_v6";
// Varias personas en un mismo teléfono: cada una con su propia clave. "" es el primer perfil de siempre.
const txt = (k) => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
const activo = txt("hendy_perfil");
const clave = (id = activo) => (id ? CLAVE + "_" + id : CLAVE);
export const claveDe = (k) => (activo ? k + "_" + activo : k);
export const perfilActivo = activo;
export function perfiles() {
  let ids = []; try { ids = JSON.parse(txt("hendy_perfiles")) || []; } catch { /* vacío */ }
  return ["", ...ids].map((id) => ({ id, nombre: leer(clave(id))?.e?.nombre || "", activo: id === activo })).filter((p) => p.nombre || p.activo);
}
export function irAPerfil(id) { localStorage.setItem("hendy_perfil", id); location.hash = "inicio"; location.reload(); }
export function nuevoPerfil() {
  const id = nuevoId(); let ids = []; try { ids = JSON.parse(txt("hendy_perfiles")) || []; } catch { /* vacío */ }
  localStorage.setItem("hendy_perfiles", JSON.stringify([...ids, id])); irAPerfil(id);
}
export function quitarPerfil(id) {
  const ids = (JSON.parse(txt("hendy_perfiles") || "[]")).filter((x) => x !== id);
  localStorage.setItem("hendy_perfiles", JSON.stringify(ids)); [clave(id), "hendy_sesion_" + id, "hendy_base_" + id, "hendy_pin_" + id].forEach((k) => localStorage.removeItem(k)); irAPerfil("");
}
export const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const vacio = () => ({
  v: 6, ts: 0, lang: "es", moneda: "PYG", nombre: "", respuestas: null, ingreso: 0, ahorroPct: 10, ritmo: "mes",
  limites: {}, metas: [], deudas: [], fijos: [], extraDeuda: 0, lecciones: [], dias: [], mision: "", xp: 0,
  proHasta: 0, coach: { mes: "", n: 0 }, chat: [], tasas: null, leccionIA: null,
  diasGasto: [], premios: [], cierres: {}, elegidas: {}, repaso: "", caja: null, cuenta: null, cobros: [],
});

// Trae los datos de la versión anterior sin borrarlos: hendy_v5 queda intacto como respaldo.
export function migrarV5(v5, extra = {}) {
  const e = vacio();
  if (!v5 || !v5.userName) return null;
  e.ts = Date.now();
  e.lang = v5.lang === "pt" ? "pt" : "es";
  e.moneda = v5.lang === "pt" ? "BRL" : "PYG";
  e.nombre = v5.userName;
  const r = v5.userData && v5.userData.answers;
  e.respuestas = r && r.situacion && r.deuda && r.meta ? r : null;
  e.lecciones = [...new Set(v5.completed || [])];
  e.xp = v5.xp || 0;
  e.proHasta = Number(v5.proUntil) || 0;
  const aMeta = (g, id) => ({ id, nombre: g.nombre || "Meta", objetivo: Number(g.objetivo) || 1, base: Number(g.ahorrado) || 0, aportes: [], fecha: "" });
  if (v5.goal && v5.goal.objetivo) e.metas.push(aMeta(v5.goal, "meta-v5"));
  (v5.retos || []).forEach((x) => e.metas.push(aMeta(x, "reto-" + x.id)));
  if (extra.usd || extra.brl) e.tasas = { USD: extra.usd || 5922, BRL: extra.brl || 1138, fecha: "" };
  const movs = (v5.gastos || []).filter((g) => g.monto > 0 && g.fecha).map((g) => ({ id: "v5-" + g.id, tipo: "g", monto: Number(g.monto), cat: "otros", fecha: g.fecha, nota: "", ts: 1 }));
  e.dias = [...new Set(movs.map((m) => m.fecha))].sort();
  return { e, movs };
}


// hendy.lat/pt es el link para compartir en portugués: quien entra por primera vez empieza en ese idioma.
export const conIdioma = (d, ruta) => (/^\/pt(\/|$)/.test(ruta) && !d.e.ts && !d.e.nombre ? { ...d, e: { ...d.e, lang: "pt", moneda: "BRL" } } : d);

export function cargar() { return conIdioma(leerDatos(), globalThis.location?.pathname || ""); }

function leerDatos() {
  const g = leer(clave());
  // El cupo del Coach es por teléfono, no por perfil.
  const cupo = leer("hendy_coach"), con = (d) => (cupo && cupo.mes && (cupo.mes !== d.e.coach.mes || cupo.n > d.e.coach.n) ? { ...d, e: { ...d.e, coach: cupo } } : d);
  if (g && g.e) {
    // Quien ya usaba Tataí conserva para el premio semanal los días en que anotó.
    const diasGasto = g.e.diasGasto || [...new Set((g.movs || []).filter((m) => m.tipo === "g" && !m.del && m.ts > 1e12).map((m) => iso(new Date(m.ts))))].sort();
    return con({ e: { ...vacio(), ...g.e, diasGasto }, movs: g.movs || [] });
  }
  if (activo) return con({ e: vacio(), movs: [] });
  const m = migrarV5(leer("hendy_v5"), { usd: Number(leer("hendy_tc_usd")), brl: Number(leer("hendy_tc_brl")) });
  return m || { e: vacio(), movs: [] };
}

export function guardar(d) {
  try { localStorage.setItem(clave(), JSON.stringify(d)); if (d.e.coach?.mes) localStorage.setItem("hendy_coach", JSON.stringify(d.e.coach)); return true; } catch { return false; }
}

// Une dos copias (dos dispositivos): el perfil más nuevo gana, y cada movimiento se resuelve por separado.
export function unir(a, b) {
  const m = new Map();
  [...a.movs, ...b.movs].forEach((x) => { const y = m.get(x.id); if (!y || (x.ts || 0) > (y.ts || 0)) m.set(x.id, x); });
  const nuevo = (a.e.ts || 0) >= (b.e.ts || 0) ? a.e : b.e;
  return { e: { ...vacio(), ...nuevo }, movs: [...m.values()] };
}

// Lo que se sube a la cuenta. Pro y el cupo los lleva el servidor; la charla con el Coach queda en el teléfono.
const LOCALES = ["proHasta", "coach", "chat"];
export const paraNube = (d) => ({ e: Object.fromEntries(Object.entries(d.e).filter(([k]) => !LOCALES.includes(k))), movs: [...d.movs].sort((x, y) => (x.id < y.id ? -1 : 1)) });

// Une lo de este teléfono (a) con lo de la cuenta (b) mirando cómo estaba la última vez que coincidieron (base):
// lo que cambió en un solo lado se respeta, y lo que cambió en los dos se suma o gana lo más nuevo.
// La base devuelve los campos en otro orden: se comparan ordenados.
export const canon = (x) => JSON.stringify(x, (_, v) => (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
const ig = (x, y) => canon(x) === canon(y);
export function unir3(base, a, b) {
  const v = vacio(), o = { ...v, ...(base || {}) }, nuevo = (a.e.ts || 0) >= (b.e.ts || 0) ? "a" : "b";
  const elegir = (z, x, y) => (ig(x, y) || ig(y, z) ? x : ig(x, z) ? y : nuevo === "a" ? x : y);
  const conjunto = (z, x, y) => [...new Set([...y, ...x])].filter((i) => (x.includes(i) && y.includes(i)) || !z.includes(i)).sort((p, q) => (p > q ? 1 : p < q ? -1 : 0));
  const objeto = (z, x, y) => Object.fromEntries([...new Set([...Object.keys(y), ...Object.keys(x)])].map((k) => [k, elegir(z[k], x[k], y[k])]).filter(([, n]) => n !== undefined));
  const porId = (z, x, y) => [...new Map([...y, ...x].map((i) => [i.id, 1])).keys()].map((id) => {
    const [zi, xi, yi] = [z, x, y].map((l) => l.find((i) => i.id === id));
    if (!xi || !yi) return zi ? null : xi || yi;
    const r = elegir(zi, xi, yi);
    if (!zi || ig(xi, zi) || ig(yi, zi)) return r;
    return { ...r, ...(r.aportes ? { aportes: [...yi.aportes, ...xi.aportes.slice(zi.aportes.length)] } : {}), ...("saldo" in r ? { saldo: Math.max(0, yi.saldo + xi.saldo - zi.saldo) } : {}) };
  }).filter(Boolean);
  const e = { ...v, ...b.e };
  Object.keys(e).forEach((k) => {
    const [z, x, y] = [o[k], k in a.e ? a.e[k] : v[k], e[k]];
    e[k] = LOCALES.includes(k) ? x : k === "ts" ? Math.max(x || 0, y || 0) : k === "xp" ? (base ? Math.max(0, x + y - z) : Math.max(x, y))
      : ["metas", "deudas", "fijos", "cobros"].includes(k) ? porId(z, x, y) : ["lecciones", "dias", "diasGasto", "premios"].includes(k) ? conjunto(z, x, y) : ["limites", "cierres", "elegidas"].includes(k) ? objeto(z, x, y) : elegir(z, x, y);
  });
  // Un teléfono recién abierto no tiene nada que aportar: manda la cuenta.
  return { e: !base && !a.e.nombre && b.e.nombre ? { ...v, ...b.e, ...Object.fromEntries(LOCALES.map((k) => [k, a.e[k]])) } : e, movs: unir(a, b).movs };
}

const MON = ["PYG", "BRL", "ARS", "UYU", "USD"];
// Respaldo importado: se valida todo, porque un archivo puede venir de cualquier lado.
export function validarRespaldo(txt) {
  const d = JSON.parse(txt);
  if (!d || d.app !== "hendy" || !d.e || !Array.isArray(d.movs)) throw new Error("formato");
  const num = (x) => (Number.isFinite(Number(x)) ? Number(x) : 0);
  const str = (x) => String(x ?? "").slice(0, 120);
  const dia = (x) => Math.min(31, Math.max(1, Math.round(num(x)) || 1));
  const F = /^\d{4}-\d{2}-\d{2}$/;
  const b = vacio(), e = d.e;
  const lista = (x) => (Array.isArray(x) ? x : []);
  return {
    e: {
      ...b, ts: Date.now(), lang: e.lang === "pt" ? "pt" : "es", moneda: MON.includes(e.moneda) ? e.moneda : "PYG",
      nombre: str(e.nombre), respuestas: e.respuestas && e.respuestas.situacion ? { situacion: str(e.respuestas.situacion), deuda: str(e.respuestas.deuda), meta: str(e.respuestas.meta) } : null,
      ingreso: num(e.ingreso), ahorroPct: Math.min(80, Math.max(0, num(e.ahorroPct))), ritmo: e.ritmo === "semana" ? "semana" : "mes", extraDeuda: num(e.extraDeuda), xp: num(e.xp),
      limites: Object.fromEntries(Object.entries(e.limites || {}).map(([k, v]) => [str(k), num(v)])),
      metas: lista(e.metas).map((m) => ({ id: str(m.id) || nuevoId(), nombre: str(m.nombre), objetivo: num(m.objetivo) || 1, base: num(m.base), fecha: F.test(m.fecha) ? m.fecha : "", aportes: lista(m.aportes).map((a) => ({ f: str(a.f), m: num(a.m) })) })),
      deudas: lista(e.deudas).map((x) => ({ id: str(x.id) || nuevoId(), nombre: str(x.nombre), saldo: num(x.saldo), tasa: num(x.tasa), min: num(x.min), ultPago: str(x.ultPago), ...(num(x.dia) ? { dia: dia(x.dia) } : {}), ...(/^\d{4}-\d{2}$/.test(x.desde) ? { desde: x.desde } : {}) })),
      fijos: lista(e.fijos).map((x) => ({ id: str(x.id) || nuevoId(), nombre: str(x.nombre), monto: num(x.monto), cat: str(x.cat) || "otros", dia: dia(x.dia), ...(x.listo ? { listo: str(x.listo) } : {}) })),
      lecciones: lista(e.lecciones).map(num).filter((n) => Number.isInteger(n) && n >= 1 && n <= 999), dias: lista(e.dias).filter((f) => F.test(f)),
      diasGasto: lista(e.diasGasto).filter((f) => F.test(f)), elegidas: Object.fromEntries(Object.entries(e.elegidas || {}).filter(([k]) => /^\d{4}-\d{2}$/.test(k)).map(([k, v]) => [k, num(v)])),
      cobros: lista(e.cobros).map((x) => ({ id: str(x.id) || nuevoId(), quien: str(x.quien), clase: ["sueldo", "cliente", "prestamo"].includes(x.clase) ? x.clase : "prestamo", saldo: num(x.saldo), fecha: F.test(x.fecha) ? x.fecha : "" })),
      caja: e.caja && F.test(e.caja.cobro) ? { n: num(e.caja.n), neto: num(e.caja.neto), cobro: e.caja.cobro } : null,
      cuenta: e.cuenta && F.test(e.cuenta.fecha) ? { n: num(e.cuenta.n), dia: Number(e.cuenta.dia) || 0, ...(Number.isFinite(e.cuenta.guardado) ? { guardado: e.cuenta.guardado } : {}), fecha: e.cuenta.fecha, visto: F.test(e.cuenta.visto) ? e.cuenta.visto : e.cuenta.fecha } : null,
      premios: [...new Set(lista(e.premios).filter((f) => F.test(f)))].slice(0, 16),
    },
    movs: d.movs.filter((m) => m && F.test(m.fecha) && num(m.monto) > 0).map((m) => ({ id: str(m.id) || nuevoId(), tipo: m.tipo === "i" ? "i" : "g", monto: num(m.monto), cat: str(m.cat), fecha: m.fecha, nota: str(m.nota), ts: num(m.ts) || 1, ...(typeof m.aparte === "boolean" ? { aparte: m.aparte } : {}), ...(m.deuda ? { deuda: { id: str(m.deuda.id), capital: num(m.deuda.capital) } } : {}), ...(m.fijo ? { fijo: str(m.fijo) } : {}), ...(m.cobro ? { cobro: str(m.cobro) } : {}), ...(m.orig && MON.includes(m.orig.mon) ? { orig: { mon: m.orig.mon, n: num(m.orig.n), t: num(m.orig.t) } } : {}), ...(m.del ? { del: true } : {}) })),
  };
}

// Sincronización con la base privada de cada persona (solo cuando la app corre como artifact de Claude).
export async function conectarNube(alRecibir) {
  const c = window.claude;
  if (!c || !c.use) return null;
  const [db, user] = await Promise.all([c.use("db"), c.use("user")]);
  const id = user && (await user.id());
  if (!db || !id) return null;
  const col = db.collection("data/users/" + id);
  const puestos = new Map();
  let cola = Promise.resolve();
  const snap = await col.get();
  let e = null; const movs = [];
  snap.docs.forEach((d) => { const v = d.data(); puestos.set(d.id, JSON.stringify(v)); d.id === "perfil" ? (e = v) : movs.push(v); });
  alRecibir(e || movs.length ? { e: e || vacio(), movs } : null);
  return (d) => {
    const docs = [["perfil", d.e], ...d.movs.map((m) => [m.id, m])];
    docs.forEach(([k, v]) => {
      const s = JSON.stringify(v);
      if (puestos.get(k) === s || (k === "perfil" && !v.ts)) return;
      puestos.set(k, s);
      cola = cola.then(() => col.doc(k).set(JSON.parse(s))).catch(() => puestos.delete(k));
    });
  };
}

// Datos inventados para recorrer la app sin cargar nada. Nunca se guardan.
export function ejemplo(lang, hoy = new Date()) {
  const br = lang === "pt", k = br ? 1 : 1000;
  const e = { ...vacio(), ts: 1, lang, moneda: br ? "BRL" : "PYG", nombre: "Lucía", respuestas: { situacion: "ajustado", deuda: "deudas_manejables", meta: "emprender" }, ingreso: 4800 * k, ahorroPct: 10,
    limites: { comida: 1150 * k, casa: 900 * k, servicios: 380 * k, transporte: 450 * k, salud: 200 * k, educacion: 0, deudas: 520 * k, familia: 250 * k, salidas: 300 * k, otros: 170 * k },
    lecciones: [1, 2, 3, 5], xp: 185, proHasta: Date.now() + 20 * 864e5, extraDeuda: 150 * k };
  const f = (n) => { const d = new Date(hoy); d.setDate(d.getDate() - n); return iso(d); };
  e.dias = [0, 1, 2, 3, 4, 6, 7, 9, 10].map(f);
  const en = (m, d) => iso(new Date(hoy.getFullYear(), hoy.getMonth() + m, d));
  e.metas = [
    { id: "m1", nombre: br ? "Fundo de emergência" : "Fondo de emergencia", objetivo: 6000 * k, base: 0, fecha: en(10, 1), aportes: [{ f: en(-2, 5), m: 900 * k }, { f: en(-1, 5), m: 700 * k }, { f: en(0, 3), m: 550 * k }] },
    { id: "m2", nombre: br ? "Máquina de costura" : "Máquina de coser", objetivo: 2400 * k, base: 400 * k, fecha: en(6, 1), aportes: [{ f: en(-1, 12), m: 200 * k }] },
  ];
  e.deudas = [
    { id: "d1", nombre: br ? "Cartão" : "Tarjeta", saldo: 3200 * k, tasa: 42.5, min: 220 * k, ultPago: en(0, 1).slice(0, 7), dia: 3 },
    { id: "d2", nombre: br ? "Moto" : "Moto", saldo: 5400 * k, tasa: 24, min: 300 * k, ultPago: en(0, 1).slice(0, 7), dia: 3 },
  ];
  e.fijos = [{ id: "f1", nombre: br ? "Aluguel" : "Alquiler", monto: 900 * k, cat: "casa", dia: 2 }, { id: "f2", nombre: br ? "Luz e água" : "Luz y agua", monto: 245 * k, cat: "servicios", dia: 5 }, { id: "f3", nombre: "Internet", monto: 130 * k, cat: "servicios", dia: 12 }, { id: "f4", nombre: br ? "Escola" : "Colegio", monto: 180 * k, cat: "educacion", dia: 28 }];
  const L = [[1, "casa", 900, "Alquiler", "Aluguel"], [2, "comida", 210, "Súper", "Mercado"], [3, "deudas", 520, "Tarjeta y moto", "Cartão e moto"], [4, "transporte", 60, "Nafta", "Gasolina"], [5, "servicios", 245, "Luz y agua", "Luz e água"], [6, "comida", 38, "Almuerzo", "Almoço"], [7, "salidas", 95, "Cumple de Ana", "Aniversário da Ana"], [8, "comida", 165, "Súper", "Mercado"], [9, "salud", 72, "Farmacia", "Farmácia"], [10, "transporte", 60, "Nafta", "Gasolina"], [11, "comida", 24, "Merienda", "Lanche"], [12, "servicios", 130, "Internet", "Internet"], [13, "familia", 90, "Útiles", "Material escolar"], [14, "comida", 180, "Súper", "Mercado"], [16, "salidas", 85, "Cine", "Cinema"], [17, "transporte", 65, "Nafta", "Gasolina"], [18, "comida", 42, "Delivery", "Delivery"], [20, "comida", 155, "Súper", "Mercado"], [21, "otros", 48, "Regalo", "Presente"], [22, "comida", 31, "Almuerzo", "Almoço"], [24, "transporte", 60, "Nafta", "Gasolina"], [26, "comida", 140, "Súper", "Mercado"], [28, "salidas", 70, "Cena", "Jantar"]];
  const movs = [];
  [0, -1, -2].forEach((m) => {
    movs.push({ id: "i" + m, tipo: "i", monto: 4800 * k, cat: "sueldo", fecha: en(m, 1), nota: "", ts: 1 });
    L.forEach(([d, c, n, es, pt], i) => { const fecha = en(m, d); if (fecha <= iso(hoy)) movs.push({ ...(!m && { 2: { fijo: "f1" }, 5: { fijo: "f2" }, 12: { fijo: "f3" } }[d === 1 ? 2 : d]), id: m + "-" + i, tipo: "g", monto: Math.round(n * (m && c !== "casa" && c !== "deudas" ? 0.88 : 1)) * k, cat: c, fecha, nota: br ? pt : es, ts: 1 }); });
  });
  return { e, movs };
}
