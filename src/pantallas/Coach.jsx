import { useEffect, useRef, useState } from "react";
import { SendHorizontal, Trash2 } from "lucide-react";
import { useHendy, PRO } from "../ctx.js";
import Robot from "../Robot.jsx";
import { mesDe } from "../lib/fecha.js";

export default function Coach() {
  const { e, t, hoy, pro, set, preguntar, actividad, ir, borrador, setBorrador, coachUso, sumarPregunta } = useHendy();
  const [c, setC] = useState(false), [err, setErr] = useState(""), [bien, setBien] = useState(false), [va, setVa] = useState("");
  const fin = useRef(null);
  const tope = coachUso.tope || (pro ? PRO.coach : PRO.coachGratis), usadas = coachUso.mes === mesDe(hoy) ? coachUso.n : 0, quedan = Math.max(0, tope - usadas);
  useEffect(() => { if (e.chat.length || c) fin.current?.scrollIntoView({ block: "end" }); }, [e.chat.length, c]);
  const enviar = async (q) => {
    q = q.trim(); if (!q || c || !quedan) return;
    const charla = [...e.chat, { role: "user", content: q }].slice(-12);
    while (charla[0].role !== "user") charla.shift();
    setC(true); setVa(q); setErr(""); setBien(false); setBorrador("");
    try {
      const r = await preguntar(charla);
      // Solo se descuenta una pregunta cuando hubo respuesta.
      set({ chat: [...charla, { role: "assistant", content: r }] });
      sumarPregunta();
      setBien(true); actividad("coach");
    } catch { setErr(t("No pude responder. Tu pregunta no se descontó.", "Não consegui responder. Sua pergunta não foi descontada.")); setBorrador(q); }
    setC(false);
  };
  const ideas = [t("¿En qué puedo recortar este mes?", "Onde posso cortar este mês?"), t("¿Conviene pagar deuda o ahorrar?", "Vale mais pagar dívida ou poupar?"), t("Armame un plan para mi meta", "Monte um plano para minha meta"), t("¿Cómo empiezo un fondo de emergencia?", "Como começo um fundo de emergência?")];
  return <div className="ancho coach">
    <header className="cab"><div className="quien">{e.chat.length > 0 && !c && <Robot key={err ? "uy" : bien ? "f" : "c"} animo={err ? "uy" : bien ? "feliz" : "calma"} size={54} />}<div><h1>Coach</h1><p className="nota">{quedan} {t("preguntas este mes", "perguntas este mês")}</p></div></div>{e.chat.length > 0 && <button className="redondo" onClick={() => set({ chat: [] })} aria-label={t("Empezar una charla nueva", "Começar uma conversa nova")}><Trash2 size={18} /></button>}</header>
    <div className="charla" aria-live="polite">
      {!e.chat.length && <>{!c && <div className="conrobot"><Robot animo={err ? "uy" : "hola"} size={118} /><p className="burbuja">{t(`Hola${e.nombre ? ", " + e.nombre : ""}. Soy Tataí, "fueguito" en guaraní. Conozco tus totales de Hendy y te ayudo a salir de esta. ¿Por dónde empezamos?`, `Olá${e.nombre ? ", " + e.nombre : ""}. Sou o Tataí, "foguinho" em guarani. Conheço seus totais na Hendy e ajudo você a sair do aperto. Por onde começamos?`)}</p></div>}{!c && <div className="chips">{ideas.map((i) => <button key={i} disabled={!quedan || c} onClick={() => enviar(i)}>{i}</button>)}</div>}</>}
      {e.chat.map((m, i) => <p key={i} className={"burbuja" + (m.role === "user" ? " yo" : "")}>{m.content}</p>)}
      {c && <p className="burbuja yo">{va}</p>}
      {c && <div className="conrobot"><Robot animo="piensa" size={76} /><p className="burbuja">{t("Estoy mirando tus números...", "Estou olhando seus números...")}</p></div>}
      {err && <p className="alerta" role="alert">{err}</p>}
      <div ref={fin} />
    </div>
    {quedan ? <form className="escribir" onSubmit={(ev) => { ev.preventDefault(); enviar(borrador); }}><label className="oculto" htmlFor="coach-q">{t("Tu pregunta", "Sua pergunta")}</label><textarea id="coach-q" rows={1} maxLength={600} value={borrador} onChange={(ev) => setBorrador(ev.target.value)} onKeyDown={(ev) => { if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); enviar(borrador); } }} placeholder={t("Escribí tu pregunta", "Escreva sua pergunta")} /><button className="btn chico" disabled={!borrador.trim() || c} aria-label={t("Enviar", "Enviar")}><SendHorizontal size={20} /></button></form>
      : <div className="medida"><p>{t("Usaste tus preguntas de este mes. Se renuevan el día 1.", "Você usou suas perguntas deste mês. Elas voltam no dia 1º.")}</p>{!pro && <button className="btn" onClick={() => ir("pro")}>{t("Ver Hendy Pro", "Ver Hendy Pro")}</button>}</div>}
    <small className="nota">{t("Para responder, la IA recibe tu pregunta y tus totales, nunca tus notas ni tu nombre. Es orientación educativa, no asesoramiento.", "Para responder, a IA recebe sua pergunta e seus totais, nunca suas notas nem seu nome. É orientação educativa, não consultoria.")}</small>
  </div>;
}
