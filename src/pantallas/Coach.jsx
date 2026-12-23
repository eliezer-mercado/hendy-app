import { useEffect, useRef, useState } from "react";
import { SendHorizontal, Trash2 } from "lucide-react";
import { useHendy, PRO } from "../ctx.js";
import { mesDe } from "../lib/fecha.js";

export default function Coach() {
  const { e, t, hoy, pro, set, preguntar, actividad, ir, borrador, setBorrador } = useHendy();
  const [c, setC] = useState(false), [err, setErr] = useState("");
  const fin = useRef(null);
  const tope = pro ? PRO.coach : PRO.coachGratis, usadas = e.coach.mes === mesDe(hoy) ? e.coach.n : 0, quedan = Math.max(0, tope - usadas);
  useEffect(() => { if (e.chat.length || c) fin.current?.scrollIntoView({ block: "end" }); }, [e.chat.length, c]);
  const enviar = async (q) => {
    q = q.trim(); if (!q || c || !quedan) return;
    const charla = [...e.chat, { role: "user", content: q }].slice(-12);
    while (charla[0].role !== "user") charla.shift();
    setC(true); setErr(""); setBorrador("");
    try {
      const r = await preguntar(charla);
      // Solo se descuenta una pregunta cuando hubo respuesta.
      set((s) => ({ chat: [...charla, { role: "assistant", content: r }], coach: { mes: mesDe(hoy), n: (s.coach.mes === mesDe(hoy) ? s.coach.n : 0) + 1 } }));
      actividad("coach");
    } catch { setErr(t("No pude responder. Tu pregunta no se descontó.", "Não consegui responder. Sua pergunta não foi descontada.")); setBorrador(q); }
    setC(false);
  };
  const ideas = [t("¿En qué puedo recortar este mes?", "Onde posso cortar este mês?"), t("¿Conviene pagar deuda o ahorrar?", "Vale mais pagar dívida ou poupar?"), t("Armame un plan para mi meta", "Monte um plano para minha meta"), t("¿Cómo empiezo un fondo de emergencia?", "Como começo um fundo de emergência?")];
  return <div className="ancho coach">
    <header className="cab"><div><h1>Coach</h1><p className="nota">{quedan} {t("preguntas este mes", "perguntas este mês")}</p></div>{e.chat.length > 0 && <button className="redondo" onClick={() => set({ chat: [] })} aria-label={t("Empezar una charla nueva", "Começar uma conversa nova")}><Trash2 size={18} /></button>}</header>
    <div className="charla" aria-live="polite">
      {!e.chat.length && <><p className="burbuja">{t(`Hola${e.nombre ? ", " + e.nombre : ""}. Conozco tus totales de Hendy: ingreso, gastos por categoría, metas y deudas. Preguntame algo concreto.`, `Olá${e.nombre ? ", " + e.nombre : ""}. Conheço seus totais na Hendy: renda, gastos por categoria, metas e dívidas. Pergunte algo concreto.`)}</p><div className="chips">{ideas.map((i) => <button key={i} disabled={!quedan || c} onClick={() => enviar(i)}>{i}</button>)}</div></>}
      {e.chat.map((m, i) => <p key={i} className={"burbuja" + (m.role === "user" ? " yo" : "")}>{m.content}</p>)}
      {c && <p className="burbuja">{t("Pensando...", "Pensando...")}</p>}
      {err && <p className="alerta" role="alert">{err}</p>}
      <div ref={fin} />
    </div>
    {quedan ? <form className="escribir" onSubmit={(ev) => { ev.preventDefault(); enviar(borrador); }}><label className="oculto" htmlFor="coach-q">{t("Tu pregunta", "Sua pergunta")}</label><textarea id="coach-q" rows={1} maxLength={600} value={borrador} onChange={(ev) => setBorrador(ev.target.value)} onKeyDown={(ev) => { if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); enviar(borrador); } }} placeholder={t("Escribí tu pregunta", "Escreva sua pergunta")} /><button className="btn chico" disabled={!borrador.trim() || c} aria-label={t("Enviar", "Enviar")}><SendHorizontal size={20} /></button></form>
      : <div className="medida"><p>{t("Usaste tus preguntas de este mes. Se renuevan el día 1.", "Você usou suas perguntas deste mês. Renovam no dia 1.")}</p>{!pro && <button className="btn" onClick={() => ir("pro")}>{t("Ver Hendy Pro", "Ver Hendy Pro")}</button>}</div>}
    <small className="nota">{t("Para responder, la IA recibe tu pregunta y tus totales, nunca tus notas ni tu nombre. Es orientación educativa, no asesoramiento.", "Para responder, a IA recebe sua pergunta e seus totais, nunca suas notas nem seu nome. É orientação educativa, não consultoria.")}</small>
  </div>;
}
