import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Numero, Segmentos, Texto } from "../componentes.jsx";
import Portada from "./Portada.jsx";
import { ElegirAhorro } from "./Ahorro.jsx";
import { MONEDAS } from "../lib/dinero.js";
import { limitesSugeridos } from "../lib/calculos.js";
import { PREGUNTAS, diagnostico } from "../data/diagnosticos.js";

export default function Bienvenida({ soloPreguntas, onFin }) {
  const { e, t, set } = useHendy();
  const [paso, setPaso] = useState(soloPreguntas ? 2 : 0), [nombre, setNombre] = useState(e.nombre), [ing, setIng] = useState(e.ingreso), [pct, setPct] = useState(e.ahorroPct), [r, setR] = useState({}), [mayor, setMayor] = useState(null);
  const qs = PREGUNTAS[e.lang], q = qs[paso - 2];
  if (paso === 0) return <Portada empezar={() => { setPaso(1); scrollTo(0, 0); }} />;
  const atras = () => (soloPreguntas && paso === 2 ? onFin() : setPaso(paso - 1));
  if (paso === 1) return <main className="ancho lectura"><button className="enlace" onClick={atras}><ArrowLeft size={18} />{t("Volver", "Voltar")}</button><h1>{t("Empecemos por lo básico", "Vamos começar pelo básico")}</h1>
    <form onSubmit={(ev) => { ev.preventDefault(); if (nombre.trim() && mayor) setPaso(2); }}><Texto id="bv-nombre" etiqueta={t("¿Cómo te llamás?", "Qual é o seu nome?")} valor={nombre} onCambio={setNombre} maxLength={40} autoComplete="given-name" />
      <span className="et">{t("¿En qué moneda manejás tu plata?", "Em que moeda você usa seu dinheiro?")}</span><Segmentos etiqueta={t("Moneda", "Moeda")} valor={e.moneda} onCambio={(moneda) => set({ moneda })} opciones={Object.entries(MONEDAS).map(([k, m]) => [k, m.simbolo])} />
      <Numero key={e.moneda} id="bv-ingreso" moneda valor={ing} onCambio={setIng} etiqueta={t("¿Cuánto te entra por mes, más o menos?", "Quanto entra por mês, mais ou menos?")} ayuda={t("Podés dejarlo vacío y cargarlo después.", "Pode deixar vazio e preencher depois.")} />{ing > 0 && <ElegirAhorro pct={pct} onCambio={setPct} ingreso={ing} />}
      <span className="et">{t("¿Tenés 18 años o más?", "Você tem 18 anos ou mais?")}</span><Segmentos etiqueta={t("¿Tenés 18 años o más?", "Você tem 18 anos ou mais?")} valor={mayor} onCambio={setMayor} opciones={[[true, t("Sí", "Sim")], [false, t("No", "Não")]]} />
      {mayor === false ? <div className="medida" role="status"><h3>{t("Por ahora, Tataí es para mayores de 18", "Por enquanto, o Tataí é para maiores de 18")}</h3><p>{t("Qué bueno que quieras aprender a manejar tu plata. Estamos pensando una versión para estudiantes. Mientras tanto, podés mirar la app junto con tu mamá, tu papá o quien te cuide.", "Que bom que você quer aprender a cuidar do seu dinheiro. Estamos pensando em uma versão para estudantes. Enquanto isso, você pode ver o app junto com sua mãe, seu pai ou quem cuida de você.")}</p></div> : <button className="btn" disabled={!nombre.trim() || !mayor}>{t("Seguir", "Continuar")}</button>}</form></main>;
  if (q) return <main className="ancho lectura"><button className="enlace" onClick={atras}><ArrowLeft size={18} />{t("Volver", "Voltar")}</button><p className="nota">{t("Pregunta", "Pergunta")} {paso - 1} {t("de", "de")} 3</p><h1>{q.pregunta}</h1><p>{q.sub}</p><div className="opciones">{q.opciones.map((o) => <button key={o.value} aria-pressed={r[q.id] === o.value} onClick={() => { setR({ ...r, [q.id]: o.value }); setPaso(paso + 1); }}><b>{o.label}</b><small>{o.desc}</small></button>)}</div></main>;
  const d = diagnostico(r, e.lang);
  const fin = () => { set((s) => ({ respuestas: r, nombre: nombre.trim() || s.nombre, ...(soloPreguntas ? {} : { ingreso: ing, ahorroPct: pct, limites: ing ? limitesSugeridos(ing * (1 - pct / 100), MONEDAS[s.moneda].paso) : {} }) })); onFin(); };
  return <main className="ancho lectura"><button className="enlace" onClick={atras}><ArrowLeft size={18} />{t("Volver", "Voltar")}</button><p className="nota">{t("Tu diagnóstico", "Seu diagnóstico")}</p><h1>{d.titulo}</h1><p className="gancho">{d.resumen}</p>
    <h2>{t("Lo que tenés a favor", "O que você tem a favor")}</h2><p>{d.fortaleza}</p><h2>{t("A qué prestarle atención", "No que prestar atenção")}</h2><p>{d.riesgo}</p><aside><h2>{t("Tu primer paso", "Seu primeiro passo")}</h2><p>{d.primer_paso}</p></aside><button className="btn" onClick={fin}>{t("Entrar a Tataí", "Entrar no Tataí")}</button></main>;
}
