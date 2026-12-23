import { useState } from "react";
import { ArrowLeft, Check, Lock, ArrowRight } from "lucide-react";
import { useHendy, PRO } from "../ctx.js";
import { Barra } from "../componentes.jsx";
import { LECCIONES } from "../data/lecciones.js";
import { mesDe } from "../lib/fecha.js";

function Leccion({ l }) {
  const { e, t, ir, setSub, completar, hoy } = useHendy();
  const x = l[e.lang], hecha = e.lecciones.includes(l.id);
  const [el, setEl] = useState(null);
  const bien = el === x.quiz.r, sig = LECCIONES.find((y) => y.id > l.id && !e.lecciones.includes(y.id));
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

export default function Academia() {
  const { e, t, ir, sub, setSub, pro } = useHendy();
  const activa = LECCIONES.find((l) => String(l.id) === String(sub));
  const bloqueada = (l) => !pro && l.id > PRO.leccionesGratis && !e.lecciones.includes(l.id);
  if (activa && !bloqueada(activa)) return <Leccion key={activa.id} l={activa} />;
  const n = e.lecciones.length, sig = LECCIONES.find((l) => !e.lecciones.includes(l.id));
  return <div className="ancho cuerpo"><header className="cab"><h1>Academia</h1></header>
    <div className="avance"><p className="grandote">{n} <small>{t("de 21 lecciones", "de 21 lições")}</small></p><Barra pct={(n / 21) * 100} /></div>
    {activa && <section className="medida"><h2>{activa[e.lang].titulo}</h2><p>{t("Esta lección es parte de Hendy Pro.", "Esta lição faz parte do Hendy Pro.")}</p><button className="btn" onClick={() => ir("pro")}>{t("Ver Hendy Pro", "Ver Hendy Pro")}</button></section>}
    <ol className="lecciones">{LECCIONES.map((l) => { const h = e.lecciones.includes(l.id), b = bloqueada(l), s = sig && sig.id === l.id && !b; return <li key={l.id}><button className={s ? "sig" : ""} onClick={() => setSub(String(l.id))}><span className={"num" + (h ? " h" : "")}>{h ? <Check size={18} /> : b ? <Lock size={16} /> : l.id}</span><span><b>{l[e.lang].titulo}</b><small>{l[e.lang].cat}{b ? ", Pro" : h ? t(", podés repasarla", ", você pode revisar") : ""}</small></span><ArrowRight size={18} /></button></li>; })}</ol>
    <Medida /></div>;
}
