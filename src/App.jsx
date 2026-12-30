import { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bot, Flame, GraduationCap, House, ReceiptText, Target, UserRound } from "lucide-react";
import { Ctx, EN_ARTIFACT } from "./ctx.js";
import { Hoja, Marca } from "./componentes.jsx";
import Robot from "./Robot.jsx";
import { cargar, conectarNube, ejemplo, guardar, nuevoId, perfilActivo, quitarPerfil, unir, vacio } from "./lib/estado.js";
import { cobros, enMano, movCobro, porEntrar, abiertas, anotarDia, avanceMeta, esAparte, pagarCuota, planDeudas, proximaCuota, proximaLeccion, puntaje, racha, resumenMes, vencimientos } from "./lib/calculos.js";
import { iso, mesDe } from "./lib/fecha.js";
import { MONEDAS, plata } from "./lib/dinero.js";
import { cat } from "./data/categorias.js";
import { instrucciones } from "./lib/coach.js";
import Inicio from "./pantallas/Inicio.jsx";
import Gastos, { HojaMov } from "./pantallas/Gastos.jsx";
import Plan from "./pantallas/Plan.jsx";
import Academia from "./pantallas/Academia.jsx";
import Coach from "./pantallas/Coach.jsx";
import Perfil from "./pantallas/Perfil.jsx";
import Pro from "./pantallas/Pro.jsx";
import Codigos from "./pantallas/Codigos.jsx";
import Grupos from "./pantallas/Grupos.jsx";
import { SECCIONES } from "./lib/grupos.js";
import Cuenta from "./pantallas/Cuenta.jsx";
import { acceso, recordarCuenta, rpc, sesion, sincronizar } from "./lib/nube.js";
import Bloqueo from "./pantallas/Bloqueo.jsx";
import { leerPin, quitarPin } from "./lib/pin.js";
import Bienvenida from "./pantallas/Bienvenida.jsx";

// Si algo falla, se muestra una salida en vez de una pantalla en blanco.
class Red extends Component {
  state = { mal: false };
  static getDerivedStateFromError() { return { mal: true }; }
  render() { return this.state.mal ? <div className="ancho lectura"><h1>Algo falló / Algo deu errado</h1><p>Tus datos siguen guardados. Seus dados continuam salvos.</p><button className="btn" onClick={() => this.setState({ mal: false })}>Volver a intentar / Tentar de novo</button></div> : this.props.children; }
}

const MISIONES = [
  ["gasto", 20, "Anotá un gasto de hoy", "Anote um gasto de hoje", "mov"],
  ["leccion", 30, "Aprobá una lección", "Passe em uma lição", "academia"],
  ["ahorro", 25, "Sumá algo a una de tus metas", "Some algo a uma das suas metas", "plan"],
  ["coach", 15, "Hacele una pregunta al Coach", "Faça uma pergunta ao Coach", "coach"],
];
const TABS = ["inicio", "gastos", "plan", "academia", "coach", "perfil", "pro", "codigos", "grupos"];
const deHash = () => { const [a, b] = location.hash.slice(1).split("-"); return TABS.includes(a) ? [a, b || ""] : ["inicio", ""]; };

function resumenCoach(e, movs, hoy) {
  const $ = (n) => plata(n, e.moneda).replace(/\u00a0/g, " "), r = resumenMes(e, movs, hoy), p = planDeudas(e.deudas, e.extraDeuda, "avalancha", hoy), q = e.respuestas || {}, mano = enMano(e, movs, r, hoy);
  return [`fecha ${hoy}; moneda ${e.moneda}`, r.ingreso ? `ingreso mensual ${$(r.ingreso)}, quiere ahorrar ${e.ahorroPct}%, gastado este mes ${$(r.gastado)}, proyección ${$(r.proyeccion)}, límite ${$(r.presupuesto)}` : "sin ingreso cargado",
    ...(porEntrar(r) > 0 ? [`de ese ingreso todavía no cobró ${$(porEntrar(r))}` + (mano ? `; hoy tiene ${$(mano.tiene)} para vivir hasta el ${mano.cobro}` : "")] : []),
    "por categoría: " + (Object.entries(r.porCat).map(([k, v]) => `${cat(k).es} ${$(v)}${e.limites[k] ? " de " + $(e.limites[k]) : ""}`).join(", ") || "sin gastos"),
    "metas: " + (e.metas.slice(0, 6).map((m, i) => { const a = avanceMeta(m, hoy); return `meta ${i + 1}: ${$(a.tiene)} de ${$(m.objetivo)}`; }).join("; ") || "ninguna"),
    "gastos fijos sin pagar este mes: " + (vencimientos(e, movs, hoy).filter((x) => !x.pagado).slice(0, 10).map((x) => `${cat(x.cat).es} ${$(x.monto)} el ${x.dia}`).join(", ") || "ninguno cargado"),
    "le deben: " + (cobros(e, hoy).lista.slice(0, 6).map((x) => `${x.clase} ${$(x.saldo)}${x.atraso > 0 ? `, atrasado ${x.atraso} días` : ""}`).join("; ") || "nada cargado"),
    "deudas: " + (e.deudas.slice(0, 8).map((d, i) => `deuda ${i + 1}: saldo ${$(d.saldo)} al ${d.tasa}% anual, cuota ${$(d.min)}${d.dia ? `, próxima el ${proximaCuota(d, hoy)}` : ""}`).join("; ") || "ninguna cargada") + (p && !p.nunca ? `; termina en ${p.meses} meses` : p ? "; las cuotas no cubren los intereses" : ""),
    `diagnóstico: situación ${q.situacion || "-"}, deudas ${q.deuda || "-"}, objetivo ${q.meta || "-"}; puntaje ${puntaje(e, movs, hoy).total}/100`].join(". ");
}

export default function App({ previo }) {
  const [real, setReal] = useState(cargar);
  const [ej, setEj] = useState(previo?.demo ? ejemplo(previo.lang || "es") : null);
  const [[tab, sub], setRuta] = useState(deHash);
  const [mov, setMov] = useState(previo?.mov || null), [toast, setToast] = useState(null), [apagada, setApagada] = useState(null), [borrador, setBorrador] = useState(previo?.borrador || ""), [preg, setPreg] = useState(false);
  const [cuenta, setCuentaE] = useState(() => { const s = !EN_ARTIFACT && sesion(); return s ? { correo: s.correo, ...s.cuenta } : null; }), [verCuenta, setVerCuenta] = useState(false), [sync, setSync] = useState("");
  const [cerrado, setCerrado] = useState(() => !EN_ARTIFACT && !!leerPin());
  const [hoy, setHoy] = useState(iso);
  const demo = !!ej, { e, movs } = ej || real;
  const setD = demo ? setEj : setReal;
  const nube = useRef(null), reloj = useRef(0), dRef = useRef(real);
  dRef.current = real;
  const t = useCallback((a, b) => (e.lang === "pt" ? b : a), [e.lang]);

  // La fecha cambia sola a medianoche, aunque la app quede abierta.
  useEffect(() => { const f = () => setHoy(iso()); const id = setInterval(f, 30000); document.addEventListener("visibilitychange", f); return () => { clearInterval(id); document.removeEventListener("visibilitychange", f); }; }, []);
  useEffect(() => { if (real.e.ts) guardar(real); nube.current?.(real); }, [real]);
  useEffect(() => { if (EN_ARTIFACT) conectarNube((x) => x && setReal((d) => unir(d, x))).then((f) => { nube.current = f; if (f) f(dRef.current); }).catch(() => {}); }, []);
  // Versión nueva: si la app está en segundo plano se recarga sola; si la estás usando, avisa y espera tu toque.
  const avisarRef = useRef(); avisarRef.current = () => setToast({ txt: t("Hay una versión nueva de Tataí", "Há uma versão nova do Tataí"), accion: [t("Actualizar", "Atualizar"), () => location.reload()] });
  useEffect(() => {
    const sw = !EN_ARTIFACT && navigator.serviceWorker; if (!sw) return;
    let habia = !!sw.controller, nueva = false;
    const recargar = () => { if (nueva && document.hidden && !document.querySelector("dialog[open]")) location.reload(); };
    const cambio = () => { if (!habia) { habia = true; return; } nueva = true; clearTimeout(reloj.current); document.hidden ? recargar() : avisarRef.current(); };
    const mirar = () => { if (document.hidden) recargar(); else sw.getRegistration().then((r) => r && r.update()).catch(() => {}); };
    sw.addEventListener("controllerchange", cambio); document.addEventListener("visibilitychange", mirar); const id = setInterval(mirar, 3600000);
    return () => { sw.removeEventListener("controllerchange", cambio); document.removeEventListener("visibilitychange", mirar); clearInterval(id); };
  }, []);
  // Con PIN, se vuelve a pedir si la app estuvo más de un minuto en segundo plano.
  useEffect(() => { let desde = 0; const f = () => { if (document.hidden) desde = Date.now(); else if (desde && Date.now() - desde > 60000 && !EN_ARTIFACT && leerPin()) setCerrado(true); }; document.addEventListener("visibilitychange", f); return () => document.removeEventListener("visibilitychange", f); }, []);
  // Cuenta: trae lo nuevo al abrir y al volver a la app; sube los cambios unos segundos después de hacerlos.
  const setCuenta = useCallback((c) => { const s = sesion(); if (!s) return setCuentaE(null); if (c) recordarCuenta(c); setCuentaE({ correo: s.correo, ...(c || s.cuenta) }); }, []);
  const sincro = useCallback(async (bajar = true) => {
    if (EN_ARTIFACT || !sesion()) return;
    setSync("va");
    try { if (bajar) setCuenta(await rpc("mi_cuenta")); await sincronizar(() => dRef.current, setReal, bajar); setSync("ok"); }
    catch (x) { setSync(x.codigo || "error"); if (["sesion_vencida", "sin_sesion"].includes(x.codigo)) setCuentaE(null); throw x; }
  }, [setCuenta]);
  useEffect(() => { const f = () => document.visibilityState === "visible" && sincro().catch(() => {}); f(); document.addEventListener("visibilitychange", f); addEventListener("online", f); return () => { document.removeEventListener("visibilitychange", f); removeEventListener("online", f); }; }, [sincro]);
  const conCuenta = !!cuenta;
  useEffect(() => { if (!conCuenta) return; const id = setTimeout(() => sincro(false).catch(() => {}), 2500); return () => clearTimeout(id); }, [real, conCuenta, sincro]);
  useEffect(() => { const f = () => setRuta(deHash()); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  useEffect(() => { document.documentElement.lang = e.lang === "pt" ? "pt-BR" : "es"; }, [e.lang]);
  useEffect(() => { window.claude?.hot?.snapshot?.(() => ({ demo, lang: e.lang, borrador, mov })); }, [demo, e.lang, borrador, mov]);

  // Solo durante un piloto que la persona aceptó: avisa qué sección abrió hoy, una vez por día. Sin montos ni detalle de adentro.
  const midiendo = !demo && !cerrado && !!real.e.nombre && !!cuenta?.grupo?.activo && SECCIONES.includes(tab), hizo = !!real.e.respuestas, marcadas = useRef(new Set());
  useEffect(() => { const k = hoy + tab + hizo; if (!midiendo || marcadas.current.has(k)) return; marcadas.current.add(k); rpc("marcar_uso", { p_seccion: tab, p_diagnostico: hizo }).catch(() => marcadas.current.delete(k)); }, [midiendo, tab, hoy, hizo]);

  const set = useCallback((x) => setD((d) => ({ ...d, e: { ...d.e, ...(typeof x === "function" ? x(d.e) : x), ts: Date.now() } })), [setD]);
  const ir = useCallback((a, b = "") => { const [x, y] = a.split("-"); const s = String(b || y || ""); history.pushState(null, "", "#" + x + (s ? "-" + s : "")); setRuta([x, s]); scrollTo(0, 0); }, []);
  const setSub = (s) => ir(tab, s);
  const avisar = (txt, deshacer, accion) => { clearTimeout(reloj.current); setToast({ txt, deshacer, accion }); reloj.current = setTimeout(() => setToast(null), deshacer || accion ? 7000 : 3500); };

  // En hendy.lat el ejemplo no regala Pro, y sus preguntas al Coach salen del cupo de la persona.
  const proCuenta = Math.max(cuenta?.pro_hasta || 0, cuenta?.regalo_hasta || 0);
  const proHasta = Math.max(demo && !EN_ARTIFACT ? real.e.proHasta : e.proHasta, proCuenta), pro = proHasta > Date.now();
  const hayLeccion = !!proximaLeccion(e, hoy, pro);
  const posibles = MISIONES.filter((m) => (m[0] !== "leccion" || hayLeccion) && (m[0] !== "ahorro" || e.metas.length > 0));
  const M = posibles[Math.floor(Date.UTC(...hoy.split("-").map((n, i) => (i === 1 ? n - 1 : +n))) / 864e5) % posibles.length];
  const mision = { txt: t(M[2], M[3]), xp: M[1], hecha: e.mision === hoy, abrir: () => (M[4] === "mov" ? setMov({}) : ir(M[4])) };
  // Marca el día como activo, suma XP y cumple la misión si corresponde. Una sola vez por día y misión.
  const actividad = (que, xp = 5) => set((s) => { const ok = M[0] === que && s.mision !== hoy; return { dias: s.dias.includes(hoy) ? s.dias : [...s.dias, hoy].slice(-400), xp: s.xp + xp + (ok ? M[1] : 0), mision: ok ? hoy : s.mision, ...(que === "gasto" ? (({ diasGasto, premios }) => ({ diasGasto, premios }))(anotarDia(s, hoy)) : {}) }; });

  const ponMov = (m) => setD((d) => ({ ...d, movs: d.movs.some((x) => x.id === m.id) ? d.movs.map((x) => (x.id === m.id ? m : x)) : [...d.movs, m] }));
  // Un pago de cuota y el saldo de su deuda se mueven siempre juntos.
  const moverSaldo = (id, n) => set((s) => ({ deudas: s.deudas.map((d) => (d.id === id ? { ...d, saldo: Math.max(0, d.saldo + n) } : d)) }));
  const pagarDeuda = (deuda, monto, anotar) => {
    const x = pagarCuota(deuda, monto, mesDe(hoy), MONEDAS[e.moneda].dec);
    const m = anotar && { id: nuevoId(), tipo: "g", monto: x.pago, cat: "deudas", fecha: hoy, nota: deuda.nombre, ts: Date.now(), deuda: { id: deuda.id, capital: x.capital } };
    set((s) => ({ deudas: s.deudas.map((d) => (d.id === deuda.id ? x.deuda : d)) }));
    if (m) { ponMov(m); actividad("gasto"); }
    const deshacer = () => { set((s) => ({ deudas: s.deudas.map((d) => (d.id === deuda.id ? deuda : d)) })); if (m) ponMov({ ...m, del: true, ts: Date.now() }); };
    if (x.deuda.saldo > 0) return avisar(t("Cuota pagada. Debés ", "Parcela paga. Você deve ") + plata(x.deuda.saldo, e.moneda), deshacer);
    setApagada({ nombre: deuda.nombre, quedan: e.deudas.filter((d) => d.id !== deuda.id && d.saldo > 0).length, deshacer });
  };
  const pagarFijo = (fijo, monto, anotar) => {
    const m = anotar && { id: nuevoId(), tipo: "g", monto, cat: fijo.cat, fecha: hoy, nota: fijo.nombre, ts: Date.now(), fijo: fijo.id };
    if (m) { ponMov(m); actividad("gasto"); } else set((s) => ({ fijos: s.fijos.map((x) => (x.id === fijo.id ? { ...x, listo: mesDe(hoy) } : x)) }));
    avisar(fijo.nombre + t(": pagado", ": pago"), () => (m ? ponMov({ ...m, del: true, ts: Date.now() }) : set((s) => ({ fijos: s.fijos.map((x) => (x.id === fijo.id ? fijo : x)) }))));
  };
  // Lo que te deben y el ingreso que lo salda también se mueven juntos.
  const moverCobro = (id, n) => set((s) => ({ cobros: s.cobros.map((c) => (c.id === id ? { ...c, saldo: Math.max(0, c.saldo + n) } : c)) }));
  const cobrar = (c, monto, anotar) => {
    const x = Math.min(monto, c.saldo), m = anotar && { ...movCobro(c, monto, hoy), id: nuevoId(), ts: Date.now() };
    moverCobro(c.id, -x); if (m) { ponMov(m); actividad("ingreso"); }
    avisar(c.saldo > x ? t("Cobrado. Te falta ", "Recebido. Falta ") + plata(c.saldo - x, e.moneda) : t("¡Cobrado completo!", "Recebido por completo!"), () => { moverCobro(c.id, x); if (m) ponMov({ ...m, del: true, ts: Date.now() }); });
  };
  const traerTasas = async () => { const d = await (await fetch("/api/cotizacion")).json(); if (!d.USD || !d.BRL) throw new Error("sin cotización"); set({ tasas: d }); return d; };
  const guardarMov = (f) => { const nuevo = !f.id; ponMov({ id: f.id || nuevoId(), tipo: f.tipo, monto: f.monto, cat: f.cat, fecha: f.fecha, nota: f.nota.trim(), ts: Date.now(), ...(f.orig ? { orig: f.orig } : {}), ...(f.fijo && f.tipo === "g" ? { fijo: f.fijo } : {}), ...(f.cobro && f.id && f.tipo === "i" ? { cobro: f.cobro } : {}), ...(f.tipo === "i" ? { aparte: esAparte(f) } : {}), ...(f.deuda && f.tipo === "g" ? { deuda: { ...f.deuda, capital: f.deuda.capital + f.monto - movs.find((x) => x.id === f.id).monto } } : {}) }); if (f.deuda) { const v0 = movs.find((x) => x.id === f.id); moverSaldo(f.deuda.id, f.tipo === "g" ? v0.monto - f.monto : f.deuda.capital); } if (f.cobro && f.id) { const v0 = movs.find((x) => x.id === f.id); moverCobro(f.cobro, f.tipo === "i" ? v0.monto - f.monto : v0.monto); } const gana = nuevo && f.tipo === "g" && !pro && abiertas(e) < 21 && anotarDia(e, hoy).gana; if (nuevo) actividad(f.tipo === "g" ? "gasto" : "ingreso"); if (gana) return avisar(t("Anotado. ¡Ganaste la lección de la semana!", "Registrado. Você ganhou a lição da semana!"), null, [t("Verla", "Ver"), () => ir("academia", LECCIONES[abiertas(e)].id)]); avisar((f.tipo === "g" ? t("Gasto de ", "Gasto de ") : t("Ingreso de ", "Renda de ")) + plata(f.monto, e.moneda) + (nuevo ? (f.tipo === "i" && esAparte(f) ? t(" sumado a tu mes", " somada ao seu mês") : t(" anotado", " registrado")) : t(" actualizado", " atualizado"))); };
  const borrarMov = (id) => { const m = movs.find((x) => x.id === id); ponMov({ ...m, del: true, ts: Date.now() }); if (m.deuda) moverSaldo(m.deuda.id, m.deuda.capital); if (m.cobro) moverCobro(m.cobro, m.monto); avisar(m.cobro ? t("Ingreso borrado. Volvió a Me deben.", "Renda apagada. Voltou para Me devem.") : m.deuda ? t("Pago borrado. El saldo de la deuda volvió a subir.", "Pagamento apagado. O saldo da dívida voltou a subir.") : t("Movimiento borrado", "Movimento apagado"), () => { ponMov({ ...m, ts: Date.now() }); if (m.deuda) moverSaldo(m.deuda.id, -m.deuda.capital); if (m.cobro) moverCobro(m.cobro, -m.monto); setToast(null); }); };
  const cambiarMoneda = (moneda, k) => setD((d) => { const dec = moneda === "PYG" ? 1 : 100, c = (n) => Math.round(n * k * dec) / dec, ts = Date.now(), s = d.e;
    return { e: { ...s, ts, moneda, caja: s.caja ? { ...s.caja, n: c(s.caja.n), neto: c(s.caja.neto) } : null, cuenta: s.cuenta ? { ...s.cuenta, n: c(s.cuenta.n), dia: c(s.cuenta.dia), ...(s.cuenta.guardado == null ? {} : { guardado: c(s.cuenta.guardado) }) } : null, ingreso: c(s.ingreso), extraDeuda: c(s.extraDeuda), limites: Object.fromEntries(Object.entries(s.limites).map(([a, b]) => [a, c(b)])), metas: s.metas.map((m) => ({ ...m, objetivo: c(m.objetivo), base: c(m.base), aportes: m.aportes.map((a) => ({ ...a, m: c(a.m) })) })), deudas: s.deudas.map((x) => ({ ...x, saldo: c(x.saldo), min: c(x.min) })), fijos: s.fijos.map((x) => ({ ...x, monto: c(x.monto) })), cobros: (s.cobros || []).map((x) => ({ ...x, saldo: c(x.saldo) })) }, movs: d.movs.map((m) => (m.del ? m : { ...m, monto: c(m.monto), ts, ...(m.orig ? { orig: { ...m.orig, t: 0 } } : {}), ...(m.deuda ? { deuda: { ...m.deuda, capital: c(m.deuda.capital) } } : {}) })) }; });
  const completar = (id) => { set((s) => ({ lecciones: s.lecciones.includes(id) ? s.lecciones : [...s.lecciones, id] })); actividad("leccion", 20); };

  const preguntar = async (charla) => {
    const resumen = resumenCoach(e, movs, hoy);
    if (EN_ARTIFACT) {
      const s = await window.claude?.use?.("sample"); if (!s) throw new Error("sin IA");
      const m = charla.map((x) => ({ ...x })); m[0].content = instrucciones(e.lang, resumen) + "\n\n" + m[0].content;
      const r = await s(m, { cache: false }); if (!r.text) throw new Error("vacío"); return r.text;
    }
    const ses = await acceso().catch(() => null);
    const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json", ...(ses ? { Authorization: "Bearer " + ses } : {}) }, body: JSON.stringify({ charla, resumen, lang: e.lang }) });
    const d = await r.json(); if (d.cuenta) setCuenta(d.cuenta); const txt = d.content?.[0]?.text; if (!r.ok || !txt) throw new Error("sin respuesta"); return txt;
  };

  const v = { e, movs, t, set, hoy, ir, sub, setSub, avisar, mision, actividad, guardarMov, borrarMov, cobrar, pagarDeuda, pagarFijo, traerTasas, cambiarMoneda, completar, preguntar, borrador, setBorrador, demo,
    pro, proHasta, cuenta, setCuenta, sync, sincro, abrirCuenta: () => setVerCuenta(true), coachUso: cuenta?.tope ? { mes: cuenta.mes, n: cuenta.coach, tope: cuenta.tope } : real.e.coach,
    sumarPregunta: () => setReal((d) => ({ ...d, e: { ...d.e, ts: Date.now(), coach: { mes: hoy.slice(0, 7), n: (d.e.coach.mes === hoy.slice(0, 7) ? d.e.coach.n : 0) + 1 } } })), abrirMov: (m) => setMov(m?.nativeEvent ? {} : m || {}), rehacer: () => setPreg(true),
    verDemo: () => { setEj(ejemplo(e.lang)); ir("inicio"); }, salirDemo: () => { setEj(null); ir("inicio"); },
    reemplazar: (d) => setReal((x) => ({ e: { ...d.e, proHasta: x.e.proHasta }, movs: unir({ e: vacio(), movs: d.movs.map((m) => ({ ...m, ts: Date.now() })) }, x).movs })),
    borrarTodo: () => { if (perfilActivo && !EN_ARTIFACT) return quitarPerfil(perfilActivo); setReal((d) => ({ e: { ...vacio(), ts: Date.now(), lang: d.e.lang, proHasta: d.e.proHasta }, movs: d.movs.map((m) => ({ id: m.id, del: true, ts: Date.now(), tipo: "g", monto: 0, cat: "otros", fecha: hoy, nota: "" })) })); quitarPin(); try { localStorage.removeItem("hendy_v5"); } catch { /* sin acceso */ } ir("inicio"); } };

  const listo = demo || !!e.nombre;
  const n = racha(e.dias, hoy);
  const NAV = useMemo(() => [["inicio", House, t("Inicio", "Início")], ["gastos", ReceiptText, "Gastos"], ["plan", Target, t("Plan", "Plano")], ["academia", GraduationCap, "Academia"], ["coach", Bot, "Coach"]], [t]);
  const P = { inicio: Inicio, gastos: Gastos, plan: Plan, academia: Academia, coach: Coach, perfil: Perfil, pro: Pro, codigos: Codigos, grupos: Grupos }[tab];
  if (cerrado) return <Ctx.Provider value={v}><Red><Bloqueo alAbrir={() => setCerrado(false)} /></Red></Ctx.Provider>;
  return <Ctx.Provider value={v}><Red>
    {!listo || preg ? <Bienvenida soloPreguntas={preg} onFin={() => { setPreg(false); scrollTo(0, 0); }} /> : <div className="app">
      <a className="salto" href="#inicio" onClick={(ev) => { ev.preventDefault(); document.querySelector("main").focus(); }}>{t("Ir al contenido", "Ir ao conteúdo")}</a>
      <header className="barra-top"><button className="logo" onClick={() => ir("inicio")}><Marca />tataí</button>
        <nav aria-label={t("Secciones", "Seções")}>{NAV.map(([id, I, l]) => <button key={id} aria-current={tab === id ? "page" : undefined} onClick={() => ir(id)}><i><I size={22} strokeWidth={1.9} /></i><span>{l}</span></button>)}</nav>
        <span className="racha" title={t("Días seguidos usando Tataí", "Dias seguidos usando o Tataí")}><Flame size={17} />{n}<span className="oculto"> {t("días seguidos", "dias seguidos")}</span></span>
        <button className="redondo" aria-label={t("Perfil", "Perfil")} aria-current={tab === "perfil" ? "page" : undefined} onClick={() => ir("perfil")}><UserRound size={20} /></button></header>
      {demo && <div className="demo"><span>{t("Datos de ejemplo, no se guardan", "Dados de exemplo, não são salvos")}</span><button onClick={v.salirDemo}>{t("Usar los míos", "Usar os meus")}</button></div>}
      <main tabIndex={-1}><P key={tab} /></main>
    </div>}
    {mov && listo && <HojaMov mov={mov} onCerrar={() => setMov(null)} />}
    {verCuenta && <Cuenta onCerrar={() => setVerCuenta(false)} />}
    {apagada && <Hoja titulo={t("¡Rembogue!", "Rembogue!")} onCerrar={() => setApagada(null)}><div className="embogue">
      <div className="e-escena" aria-hidden="true"><svg className="e-llama" viewBox="-100 -300 210 305"><path fill="#ff5533" d="M0 0C-62 0-92-42-88-92c3-40 30-58 34-98 22 14 30 34 30 54 22-28 26-72 6-112 66 24 116 88 110 158C88-34 56 0 0 0Z" /></svg><Robot animo="feliz" size={128} /></div>
      <h3>{t("Apagaste ", "Você apagou ")}{apagada.nombre}</h3>
      <p>{apagada.quedan ? t(apagada.quedan === 1 ? "Un incendio menos. Te queda una deuda por apagar." : `Un incendio menos. Te quedan ${apagada.quedan} deudas por apagar.`, apagada.quedan === 1 ? "Um incêndio a menos. Falta apagar uma dívida." : `Um incêndio a menos. Faltam ${apagada.quedan} dívidas para apagar.`) : t("Era la última. Ya no te queda ninguna deuda anotada.", "Era a última. Você não tem mais nenhuma dívida anotada.")}</p>
      <small>{t("Rembogue: «lo apagaste» en guaraní.", "Rembogue: «você apagou» em guarani.")}</small>
      <button className="btn" onClick={() => setApagada(null)}>{t("Seguir", "Continuar")}</button>
      <button className="enlace" onClick={() => { apagada.deshacer(); setApagada(null); }}>{t("Deshacer el pago", "Desfazer o pagamento")}</button></div></Hoja>}
    <div className="toast" role="status">{toast && <div><span>{toast.txt}</span>{toast.deshacer && <button onClick={() => { toast.deshacer(); setToast(null); }}>{t("Deshacer", "Desfazer")}</button>}{toast.accion && <button onClick={() => { toast.accion[1](); setToast(null); }}>{toast.accion[0]}</button>}</div>}</div>
  </Red></Ctx.Provider>;
}
