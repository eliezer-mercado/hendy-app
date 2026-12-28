import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Compass, Flame, Lock, PiggyBank, Play, Rocket, Scale, Smartphone, TrendingUp } from "lucide-react";
import Anillo from "../Anillo.jsx";
import Robot from "../Robot.jsx";
import { useHendy } from "../ctx.js";
import { LECCIONES } from "../data/lecciones.js";
import { mesDe, nombreMes, sumarMeses } from "../lib/fecha.js";
import Repaso from "./Repaso.jsx";
import { DIAS_PREMIO, abiertas, deBase, leccionAbierta, lecciones, proximaLeccion, semana, temaDe, temas } from "../lib/calculos.js";

function Leccion({ l }) {
  const { e, t, hoy, ir, setSub, completar, pro } = useHendy();
  const x = l[e.lang], hecha = e.lecciones.includes(l.id);
  const [el, setEl] = useState(null);
  const bien = el === x.quiz.r, sig = proximaLeccion({ ...e, lecciones: [...e.lecciones, l.id] }, hoy, pro);
  const elegir = (i) => { setEl(i); if (i === x.quiz.r && !hecha) completar(l.id); };
  return <article className="ancho lectura">
    <button className="enlace" onClick={() => setSub("")}><ArrowLeft size={18} />{t("Todas las lecciones", "Todas as lições")}</button>
    <p className="nota">{x.cat}</p><h1>{x.titulo}</h1>
    <p className="gancho">{x.gancho}</p>
    {x.cuerpo.split("\n\n").map((p) => <p key={p}>{p}</p>)}
    <aside><h2>{t("Hacé la cuenta", "Faça a conta")}</h2><p>{x.dato}</p></aside>
    <section className="quiz"><h2>{x.quiz.p}</h2>
      {x.quiz.o.map((o, i) => <button key={o} aria-pressed={el === i} className={el === i ? (bien ? "ok" : "no") : ""} disabled={bien && el !== i} onClick={() => elegir(i)}>{o}{el === i && bien && <Check size={20} />}</button>)}
      <div role="status">{el !== null && (bien ? <p><b>{t("Correcto.", "Correto.")}</b> {x.quiz.e}</p> : <p><b>{t("No es esa.", "Não é essa.")}</b> {t("Volvé a leer y probá otra vez.", "Leia de novo e tente outra vez.")}</p>)}</div></section>
    {(bien || hecha) && <section className="paso"><h2>{t("Tu paso de este mes", "Seu passo deste mês")}</h2><p>{x.accion}</p>{sig ? <button className="btn" onClick={() => ir("academia", sig.id)}>{t("Siguiente: ", "Próxima: ")}{sig[e.lang].titulo}</button> : <button className="btn" onClick={() => setSub("")}>{t("Volver a la Academia", "Voltar à Academia")}</button>}</section>}
  </article>;
}

function Medida() {
  const { e, t, hoy, pro, preguntar, set, ir } = useHendy();
  const [c, setC] = useState(false), [err, setErr] = useState(false);
  const mia = e.leccionIA && e.leccionIA.mes === mesDe(hoy) ? e.leccionIA.txt : "";
  const pedir = async () => { setC(true); setErr(false); try { const txt = await preguntar([{ role: "user", content: t("Escribime una lección corta para mi situación actual, usando mi resumen. Un título, tres párrafos y una tarea para esta semana.", "Escreva uma lição curta para minha situação atual, usando meu resumo. Um título, três parágrafos e uma tarefa para esta semana.") }]); set({ leccionIA: { mes: mesDe(hoy), txt } }); } catch { setErr(true); } setC(false); };
  return <section className="medida"><h2>{t("Tu lección a medida del mes", "Sua lição sob medida do mês")}</h2>
    {mia ? mia.split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>) : <p>{t("La IA escribe una lección con tus propios números. Una por mes, incluida en Pro.", "A IA escreve uma lição com seus próprios números. Uma por mês, incluída no Pro.")}</p>}
    {!mia && <button className="btn sec" disabled={c} onClick={pro ? pedir : () => ir("pro")}>{c ? t("Escribiendo...", "Escrevendo...") : pro ? t("Escribir mi lección", "Escrever minha lição") : t("Ver Hendy Pro", "Ver Hendy Pro")}</button>}
    {err && <p className="alerta" role="alert">{t("No se pudo escribir ahora. Probá en un rato.", "Não foi possível escrever agora. Tente daqui a pouco.")}</p>}</section>;
}

export function Semanal() {
  const { e, t, hoy, pro, abrirMov, ir } = useHendy();
  if (pro || abiertas(e) >= 21) return null;
  const s = semana(e, hoy), n = Math.min(DIAS_PREMIO, s.n), prox = LECCIONES[abiertas(e)], ult = LECCIONES[abiertas(e) - 1];
  return <section className="panel semanal"><h2>{s.ganada ? t("Ganaste la lección de la semana", "Você ganhou a lição da semana") : t("Tu lección de la semana", "Sua lição da semana")}</h2>
    <div className="puntitos" role="img" aria-label={t(`${n} de ${DIAS_PREMIO} días`, `${n} de ${DIAS_PREMIO} dias`)}>{Array.from({ length: DIAS_PREMIO }, (_, i) => <i key={i} className={i < n || s.ganada ? "on" : ""}>{i < n || s.ganada ? <Check size={18} /> : i + 1}</i>)}</div>
    {s.ganada ? <><p>{t("Anotaste gastos 3 días. El lunes empieza la próxima.", "Você anotou gastos em 3 dias. Na segunda começa a próxima.")}</p><button className="btn" onClick={() => ir("academia", ult.id)}>{ult[e.lang].titulo}</button></>
      : <><p>{t(`Anotá gastos en ${DIAS_PREMIO} días de esta semana y se abre `, `Anote gastos em ${DIAS_PREMIO} dias desta semana e você abre `)}<b>{prox[e.lang].titulo}</b>. {t(`Vas ${n} de ${DIAS_PREMIO}.`, `Você tem ${n} de ${DIAS_PREMIO}.`)}</p><button className="btn sec" onClick={() => abrirMov()}>{t("Anotar gasto", "Registrar gasto")}</button></>}
  </section>;
}

const Fila = ({ l, sig, nota }) => { const { e, pro, setSub } = useHendy(), h = e.lecciones.includes(l.id), b = !leccionAbierta(e, l.id, pro);
  return <li><button className={sig && !b && !h ? "sig" : ""} onClick={() => setSub(String(l.id))}><span className={"num" + (h ? " h" : "")}>{h ? <Check size={18} /> : b ? <Lock size={16} /> : <Flame size={18} />}</span><span><b>{l[e.lang].titulo}</b><small>{nota}</small></span><ArrowRight size={18} /></button></li>; };

function Tema({ x }) {
  const { e, t, hoy, pro } = useHendy(), actual = x.mes === mesDe(hoy), mia = e.elegidas?.[x.mes], n = x.lecciones.filter((l) => e.lecciones.includes(l.id)).length;
  const nota = (l) => (e.lecciones.includes(l.id) ? t("Hecha, podés repasarla", "Concluída, dá para rever") : leccionAbierta(e, l.id, pro) ? t("Lista para leer, 2 minutos", "Pronta para ler, 2 minutos") : actual && !mia ? t("Podés elegir esta", "Você pode escolher esta") : t("Con Hendy Pro", "Com o Hendy Pro"));
  return <><p>{pro ? t(`Llevás ${n} de ${x.lecciones.length}.`, `Você fez ${n} de ${x.lecciones.length}.`) : actual && !mia ? t("Elegí una gratis este mes. Con Pro tenés las 4.", "Escolha uma grátis este mês. Com o Pro você tem as 4.") : t("Con Pro tenés las 4.", "Com o Pro você tem as 4.")}</p>
    <ol className="lecciones">{x.lecciones.map((l) => <Fila key={l.id} l={l} sig nota={nota(l)} />)}</ol></>;
}

const ETAPAS = [["Básicos", "Básicos", Compass], ["Ahorro", "Poupança", PiggyBank], ["Deudas", "Dívidas", Scale], ["Pagos", "Pagamentos", Smartphone], ["Emprender", "Empreender", Rocket], ["Inversión", "Investimento", TrendingUp]];

// Lo que toca ahora, en grande. Si no hay ninguna abierta, muestra cómo ganar la próxima.
function Proxima({ l }) {
  const { e, t, setSub } = useHendy(), n = deBase(e);
  if (!l && n < 21) return <Semanal />;
  return <section className="panel proxima"><Robot animo={l ? "hola" : "feliz"} size={86} /><div>
    {l ? <><small>{e.lecciones.length ? t("Tu próxima lección", "Sua próxima lição") : t("Empezá por acá", "Comece por aqui")}</small><h2>{l[e.lang].titulo}</h2><p>{l[e.lang].gancho}</p><button className="btn" onClick={() => setSub(String(l.id))}><Play size={18} />{t("Leer, 2 minutos", "Ler, 2 minutos")}</button></>
      : <><h2>{t("Terminaste las 21", "Você terminou as 21")}</h2><p>{t("Hacé un repaso para no olvidarte de nada. Cada mes llega un tema nuevo.", "Faça uma revisão para não esquecer nada. Todo mês chega um tema novo.")}</p><button className="btn" onClick={() => setSub("repaso")}>{t("Hacer un repaso", "Fazer uma revisão")}</button></>}</div></section>;
}

function Camino({ estado, sig }) {
  const { e, t } = useHendy();
  return <section className="camino"><h2>{t("Tu camino", "Seu caminho")}</h2><ol>{ETAPAS.map(([a, b, I]) => {
    const l = LECCIONES.filter((x) => x.es.cat === a), h = l.filter((x) => e.lecciones.includes(x.id)), f = l.filter((x) => !h.includes(x)), lista = h.length === l.length;
    return <li key={a} className={lista ? "lista" : ""}><details open={!!sig && f.includes(sig)}><summary><Anillo pct={(h.length / l.length) * 100} size={64} grosor={8}>{lista ? <Check size={26} /> : <I size={24} />}</Anillo><span><b>{t(a, b)}</b><small>{lista ? t("Completa", "Completa") : t(`${h.length} de ${l.length} lecciones`, `${h.length} de ${l.length} lições`)}</small></span><ChevronDown size={20} className="flecha" /></summary>
      <ol className="lecciones">{[...f, ...h].map((x) => <Fila key={x.id} l={x} sig={sig === x} nota={estado(x)} />)}</ol></details></li>; })}</ol></section>;
}

export default function Academia() {
  const { e, t, hoy, set, ir, sub, setSub, pro } = useHendy();
  const activa = lecciones(hoy).find((l) => String(l.id) === String(sub));
  const bloqueada = (l) => !leccionAbierta(e, l.id, pro);
  if (activa && !bloqueada(activa)) return <Leccion key={activa.id} l={activa} />;
  const estado = (l) => (e.lecciones.includes(l.id) ? t("Hecha, podés repasarla", "Concluída, dá para rever") : !bloqueada(l) ? t("Lista para leer, 2 minutos", "Pronta para ler, 2 minutos") : l.id > 21 ? (temaDe(mesDe(hoy))?.lecciones.includes(l) && !e.elegidas?.[mesDe(hoy)] ? t("Podés elegir esta", "Você pode escolher esta") : t("Con Hendy Pro", "Com o Hendy Pro")) : l.id === abiertas(e) + 1 ? t("La próxima que ganás", "A próxima que você ganha") : t("Por abrir", "Para abrir"));
  if (sub === "repaso" && e.lecciones.length >= 3) return <Repaso />;
  const tema = temaDe(mesDe(hoy)), viejos = temas(hoy).filter((x) => x !== tema), viene = temaDe(sumarMeses(mesDe(hoy), 1));
  const delTema = activa && activa.id > 21, puede = delTema && tema?.lecciones.includes(activa) && !e.elegidas?.[tema.mes];
  const n = deBase(e), sig = LECCIONES.find((l) => !e.lecciones.includes(l.id) && !bloqueada(l));
  if (delTema) return <article className="ancho lectura"><button className="enlace" onClick={() => setSub("")}><ArrowLeft size={18} />{t("Todas las lecciones", "Todas as lições")}</button><p className="nota">{activa[e.lang].cat}</p><h1>{activa[e.lang].titulo}</h1><p className="gancho">{activa[e.lang].gancho}</p>
    {puede ? <><p>{t("Podés abrir una lección del tema por mes. Si elegís esta, las otras tres quedan para Pro.", "Você pode abrir uma lição do tema por mês. Se escolher esta, as outras três ficam para o Pro.")}</p><button className="btn" onClick={() => set((s) => ({ elegidas: { ...s.elegidas, [tema.mes]: activa.id } }))}>{t("Elegir esta", "Escolher esta")}</button> <button className="btn sec" onClick={() => ir("pro")}>{t("Abrir las 4 con Pro", "Abrir as 4 com o Pro")}</button></>
      : <><p>{t("Esta lección es de Hendy Pro.", "Esta lição é do Hendy Pro.")}</p><button className="btn" onClick={() => ir("pro")}>{t("Ver Hendy Pro", "Ver Hendy Pro")}</button></>}</article>;
  return <div className="ancho cuerpo"><header className="cab"><h1>Academia</h1></header>
    <div className="ticks" role="img" aria-label={t(`${n} de 21 lecciones`, `${n} de 21 lições`)}><p><b>{n}</b> {t("de 21 lecciones", "de 21 lições")}</p><div>{LECCIONES.map((l, i) => <i key={l.id} className={i < n ? "si" : ""} />)}</div></div>
    {activa && <section className="medida"><h2>{activa[e.lang].titulo}</h2><p>{t("Todavía está cerrada. Ganás una por semana usando Hendy, o las abrís todas hoy con Pro.", "Ainda está fechada. Você ganha uma por semana usando a Hendy, ou abre todas hoje com o Pro.")}</p><button className="btn" onClick={() => ir("pro")}>{t("Ver Hendy Pro", "Ver Hendy Pro")}</button></section>}
    <Proxima l={sig} />
    {tema ? <section className="panel tema"><p className="nota">{t(`Tema de ${nombreMes(hoy, "es")}`, `Tema de ${nombreMes(hoy, "pt")}`)}</p><h2>{tema[e.lang]}</h2><Tema x={tema} /></section>
      : viene && <p className="nota">{t(`El 1 de ${nombreMes(viene.mes, "es")} llega un tema nuevo: `, `Em 1º de ${nombreMes(viene.mes, "pt")} chega um tema novo: `)}<b>{viene[e.lang]}</b>.</p>}
    {sig && <Semanal />}
    <Camino estado={estado} sig={sig} />
    {(n < 21 || sig) && e.lecciones.length >= 3 && <section className="panel"><h2>{t("¿Cuánto te acordás?", "Quanto você lembra?")}</h2><p>{t("Cinco preguntas mezcladas de lo que ya leíste.", "Cinco perguntas misturadas do que você já leu.")}</p><button className="btn sec" onClick={() => setSub("repaso")}>{t("Hacer un repaso", "Fazer uma revisão")}</button></section>}
    {viejos.length > 0 && <section><h2>{t("Temas de otros meses", "Temas de outros meses")}</h2>{viejos.map((x) => <details key={x.mes} className="viejo"><summary>{x[e.lang]}</summary><Tema x={x} /></details>)}</section>}
    <Medida /></div>;
}
