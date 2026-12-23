import { useState } from "react";
import { ArrowLeft, Check, Lock, ArrowRight } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Barra } from "../componentes.jsx";
import { LECCIONES } from "../data/lecciones.js";
import { mesDe } from "../lib/fecha.js";
import { DIAS_PREMIO, abiertas, leccionAbierta, semana } from "../lib/calculos.js";

function Leccion({ l }) {
  const { e, t, ir, setSub, completar, pro } = useHendy();
  const x = l[e.lang], hecha = e.lecciones.includes(l.id);
  const [el, setEl] = useState(null);
  const bien = el === x.quiz.r, sig = LECCIONES.find((y) => y.id > l.id && !e.lecciones.includes(y.id) && leccionAbierta(e, y.id, pro));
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
      : <><p>{t(`Anotá gastos en ${DIAS_PREMIO} días de esta semana y se abre `, `Anote gastos em ${DIAS_PREMIO} dias desta semana e abre `)}<b>{prox[e.lang].titulo}</b>. {t(`Vas ${n} de ${DIAS_PREMIO}.`, `Você tem ${n} de ${DIAS_PREMIO}.`)}</p><button className="btn sec" onClick={() => abrirMov()}>{t("Anotar gasto", "Anotar gasto")}</button></>}
  </section>;
}

export default function Academia() {
  const { e, t, ir, sub, setSub, pro } = useHendy();
  const activa = LECCIONES.find((l) => String(l.id) === String(sub));
  const bloqueada = (l) => !leccionAbierta(e, l.id, pro);
  if (activa && !bloqueada(activa)) return <Leccion key={activa.id} l={activa} />;
  const n = e.lecciones.length, sig = LECCIONES.find((l) => !e.lecciones.includes(l.id));
  return <div className="ancho cuerpo"><header className="cab"><h1>Academia</h1></header>
    <div className="avance"><p className="grandote">{n} <small>{t("de 21 lecciones", "de 21 lições")}</small></p><Barra pct={(n / 21) * 100} /></div>
    {activa && <section className="medida"><h2>{activa[e.lang].titulo}</h2><p>{t("Todavía está cerrada. Ganás una por semana usando Hendy, o las abrís todas hoy con Pro.", "Ainda está fechada. Você ganha uma por semana usando a Hendy, ou abre todas hoje com o Pro.")}</p><button className="btn" onClick={() => ir("pro")}>{t("Ver Hendy Pro", "Ver Hendy Pro")}</button></section>}
    <Semanal />
    <ol className="lecciones">{LECCIONES.map((l) => { const h = e.lecciones.includes(l.id), b = bloqueada(l), s = sig && sig.id === l.id && !b; return <li key={l.id}><button className={s ? "sig" : ""} onClick={() => setSub(String(l.id))}><span className={"num" + (h ? " h" : "")}>{h ? <Check size={18} /> : b ? <Lock size={16} /> : l.id}</span><span><b>{l[e.lang].titulo}</b><small>{l[e.lang].cat}{b ? (l.id === abiertas(e) + 1 ? t(", la próxima que ganás", ", a próxima que você ganha") : t(", por abrir", ", para abrir")) : h ? t(", podés repasarla", ", você pode revisar") : ""}</small></span><ArrowRight size={18} /></button></li>; })}</ol>
    <Medida /></div>;
}
