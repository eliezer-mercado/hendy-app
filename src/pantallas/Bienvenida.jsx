import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Llama, Marca, Numero, Segmentos, Texto } from "../componentes.jsx";
import { MONEDAS } from "../lib/dinero.js";
import { limitesSugeridos } from "../lib/calculos.js";
import { PREGUNTAS, diagnostico } from "../data/diagnosticos.js";

export default function Bienvenida({ soloPreguntas, onFin }) {
  const { e, t, set, verDemo } = useHendy();
  const [paso, setPaso] = useState(soloPreguntas ? 2 : 0), [nombre, setNombre] = useState(e.nombre), [ing, setIng] = useState(e.ingreso), [r, setR] = useState({});
  const qs = PREGUNTAS[e.lang], q = qs[paso - 2];
  if (paso === 0) return <main className="portada"><div className="ancho"><div>
    <p className="logo"><Marca size={34} />hendy</p>
    <h1>{t("Dejá de estarlo.", "Saia do aperto.")}</h1>
    <p>{t("Sabé cuánto podés gastar hoy, en qué se te va la plata y en qué mes terminás de pagar tus deudas.", "Saiba quanto pode gastar hoje, para onde vai seu dinheiro e em que mês termina de pagar suas dívidas.")}</p>
    <div className="acc"><button className="btn claro" onClick={() => setPaso(1)}>{t("Empezar gratis", "Começar grátis")}</button><button className="btn borde" onClick={verDemo}>{t("Ver con datos de ejemplo", "Ver com dados de exemplo")}</button></div>
    <Segmentos etiqueta="Idioma" valor={e.lang} onCambio={(lang) => set({ lang, moneda: lang === "pt" ? "BRL" : "PYG" })} opciones={[["es", "Español"], ["pt", "Português"]]} />
  </div><Llama fuego={0.95} monedas={0.5} /></div></main>;
  const atras = () => (soloPreguntas && paso === 2 ? onFin() : setPaso(paso - 1));
  if (paso === 1) return <main className="ancho lectura"><button className="enlace" onClick={atras}><ArrowLeft size={18} />{t("Volver", "Voltar")}</button><h1>{t("Empecemos por lo básico", "Vamos começar pelo básico")}</h1>
    <form onSubmit={(ev) => { ev.preventDefault(); if (nombre.trim()) setPaso(2); }}><Texto id="bv-nombre" etiqueta={t("¿Cómo te llamás?", "Qual é o seu nome?")} valor={nombre} onCambio={setNombre} maxLength={40} autoComplete="given-name" />
      <span className="et">{t("¿En qué moneda manejás tu plata?", "Em que moeda você usa seu dinheiro?")}</span><Segmentos etiqueta={t("Moneda", "Moeda")} valor={e.moneda} onCambio={(moneda) => set({ moneda })} opciones={Object.entries(MONEDAS).map(([k, m]) => [k, m.simbolo])} />
      <Numero key={e.moneda} id="bv-ingreso" moneda valor={ing} onCambio={setIng} etiqueta={t("¿Cuánto te entra por mes, más o menos?", "Quanto entra por mês, mais ou menos?")} ayuda={t("Podés dejarlo vacío y cargarlo después.", "Pode deixar vazio e preencher depois.")} /><button className="btn" disabled={!nombre.trim()}>{t("Seguir", "Continuar")}</button></form></main>;
  if (q) return <main className="ancho lectura"><button className="enlace" onClick={atras}><ArrowLeft size={18} />{t("Volver", "Voltar")}</button><p className="nota">{t("Pregunta", "Pergunta")} {paso - 1} {t("de", "de")} 3</p><h1>{q.pregunta}</h1><p>{q.sub}</p><div className="opciones">{q.opciones.map((o) => <button key={o.value} aria-pressed={r[q.id] === o.value} onClick={() => { setR({ ...r, [q.id]: o.value }); setPaso(paso + 1); }}><b>{o.label}</b><small>{o.desc}</small></button>)}</div></main>;
  const d = diagnostico(r, e.lang);
  const fin = () => { set((s) => ({ respuestas: r, nombre: nombre.trim() || s.nombre, ...(soloPreguntas ? {} : { ingreso: ing, limites: ing ? limitesSugeridos(ing * (1 - s.ahorroPct / 100), MONEDAS[s.moneda].paso) : {} }) })); onFin(); };
  return <main className="ancho lectura"><button className="enlace" onClick={atras}><ArrowLeft size={18} />{t("Volver", "Voltar")}</button><p className="nota">{t("Tu diagnóstico", "Seu diagnóstico")}</p><h1>{d.titulo}</h1><p className="gancho">{d.resumen}</p>
    <h2>{t("Lo que tenés a favor", "O que você tem a favor")}</h2><p>{d.fortaleza}</p><h2>{t("A qué prestarle atención", "No que prestar atenção")}</h2><p>{d.riesgo}</p><aside><h2>{t("Tu primer paso", "Seu primeiro passo")}</h2><p>{d.primer_paso}</p></aside><button className="btn" onClick={fin}>{t("Entrar a Hendy", "Entrar na Hendy")}</button></main>;
}
