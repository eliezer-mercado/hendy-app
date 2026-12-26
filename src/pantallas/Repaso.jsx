// Repaso: cinco preguntas mezcladas de lo que ya aprendiste. Suma XP una vez por día.
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Barra } from "../componentes.jsx";
import Robot from "../Robot.jsx";
import { lecciones } from "../lib/calculos.js";

const mezclar = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const armar = (e, hoy) => mezclar(lecciones(hoy).filter((l) => e.lecciones.includes(l.id))).slice(0, 5).map((l) => ({ l, orden: mezclar([0, 1, 2]) }));

export default function Repaso() {
  const { e, set, t, hoy, ir, setSub, actividad } = useHendy();
  const [juego, setJuego] = useState(() => armar(e, hoy)), [i, setI] = useState(0), [el, setEl] = useState(null), [bien, setBien] = useState([]);
  const volver = <button className="enlace" onClick={() => setSub("")}><ArrowLeft size={18} />{t("Volver a la Academia", "Voltar à Academia")}</button>;
  if (i >= juego.length) {
    const malas = juego.filter((x) => !bien.includes(x.l.id));
    return <article className="ancho lectura">{volver}<div className="festejo"><Robot animo={malas.length > juego.length / 2 ? "calma" : "feliz"} size={96} /><h1>{t(`Acertaste ${bien.length} de ${juego.length}`, `Você acertou ${bien.length} de ${juego.length}`)}</h1></div>
      <p className="gancho">{malas.length ? t("Lo que fallaste es justo lo que conviene releer.", "O que você errou é justamente o que vale reler.") : t("Lo tenés claro. Ahora toca usarlo.", "Está claro para você. Agora é usar.")}</p>
      {malas.length > 0 && <ol className="lecciones">{malas.map(({ l }) => <li key={l.id}><button onClick={() => ir("academia", l.id)}><span className="num">{"?"}</span><span><b>{l[e.lang].titulo}</b><small>{l[e.lang].cat}</small></span></button></li>)}</ol>}
      <button className="btn mt" onClick={() => { setJuego(armar(e, hoy)); setI(0); setBien([]); setEl(null); }}>{t("Otra vuelta", "Mais uma rodada")}</button></article>;
  }
  const { l, orden } = juego[i], q = l[e.lang].quiz, ok = el === q.r;
  const seguir = () => { if (i === juego.length - 1 && e.repaso !== hoy) { actividad("leccion", 10); set({ repaso: hoy }); } setEl(null); setI(i + 1); };
  return <article className="ancho lectura">{volver}<p className="nota">{t("Repaso", "Revisão")}, {i + 1} {t("de", "de")} {juego.length}</p><Barra pct={((i + (el !== null ? 1 : 0)) / juego.length) * 100} />
    <section className="quiz"><h2>{q.p}</h2>
      {orden.map((o) => <button key={o} aria-pressed={el === o} className={el === null ? "" : o === q.r ? "ok" : el === o ? "no" : ""} disabled={el !== null} onClick={() => { setEl(o); if (o === q.r) setBien((b) => [...b, l.id]); }}>{q.o[o]}{el !== null && o === q.r && <Check size={20} />}</button>)}
      <div role="status">{el !== null && <p><b>{ok ? t("Correcto.", "Correto.") : t("No es esa.", "Não é essa.")}</b> {q.e}</p>}</div></section>
    {el !== null && <button className="btn seguir" onClick={seguir}>{i === juego.length - 1 ? t("Ver cómo me fue", "Ver como fui") : t("Siguiente", "Próxima")}</button>}</article>;
}
