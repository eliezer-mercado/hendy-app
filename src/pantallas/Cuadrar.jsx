// ¿Cuadra con tu banco? Tataí lleva la cuenta de toda la plata y la persona la compara con la real.
import { useState } from "react";
import { Landmark } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja, Numero, Segmentos } from "../componentes.jsx";
import Robot from "../Robot.jsx";
import { contar, cuadra, esperado } from "../lib/calculos.js";
import { MONEDAS, plata } from "../lib/dinero.js";
import { deIso, fechaCorta, mesDe, nombreMes } from "../lib/fecha.js";

const diasDe = (a, b) => Math.round((deIso(b) - deIso(a)) / 864e5);

export function HojaCuadrar({ falta = 0, onCerrar }) {
  const { e, movs, set, t, hoy, avisar, abrirMov, guardarMov, ir } = useHendy(), $ = (n) => plata(n, e.moneda), c = e.cuenta;
  const [n, setN] = useState(0), [cobro, setCobro] = useState(false), [ver, setVer] = useState(false);
  const debe = c ? esperado(c, movs, e.metas) : 0, r = c && cuadra(debe, n, MONEDAS[e.moneda].dec);
  // Si estaba contando los días hasta cobrar, ese cálculo también pasa a usar la plata real.
  const dejar = (extra = 0) => set((s) => ({ cuenta: contar(movs, n, hoy, extra, s.metas), ...(s.caja && s.caja.cobro > hoy ? { caja: contarCaja(movs, n, s.caja.cobro) } : {}) }));
  const visto = () => set((s) => ({ cuenta: { ...s.cuenta, visto: hoy } }));
  const ayuda = t("Tu banco, tu billetera y el efectivo, todo junto. Si ahí tenés también el ahorro de tus metas, restalo.", "Seu banco, sua carteira e o dinheiro vivo, tudo junto. Se a poupança das suas metas também está aí, desconte.");
  if (!c) return <Hoja titulo={t("Tu plata de hoy", "Seu dinheiro de hoje")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (cobro) guardarMov({ tipo: "i", cat: "sueldo", monto: falta, fecha: hoy, nota: "", aparte: false }); dejar(cobro ? falta : 0); avisar(t("Listo. Desde ahora te llevo la cuenta.", "Pronto. A partir de agora eu acompanho a conta.")); onCerrar(); }}>
      <Numero grande id="cuenta-n" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("Abrí la app de tu banco. ¿Cuánto tenés en total?", "Abra o app do seu banco. Quanto você tem no total?")} ayuda={ayuda} />
      {falta > 0 && <><span className="et mt">{t(`¿Ya está ahí tu sueldo de ${nombreMes(hoy, "es")}, ${$(falta)}?`, `Seu salário de ${nombreMes(hoy, "pt")}, ${$(falta)}, já está aí?`)}</span><Segmentos etiqueta={t("¿Ya cobraste?", "Já recebeu?")} valor={cobro} onCambio={setCobro} opciones={[[true, t("Sí, ya cobré", "Sim, já recebi")], [false, t("Todavía no", "Ainda não")]]} /></>}
      <p className="nota">{t("Resto cada gasto que anotes y lo que guardes en tus metas, y sumo la plata que te entre. Una vez por semana comparás con tu banco y ves si se te pasó algo.", "Desconto cada gasto que você registrar e o que guardar nas metas, e somo o dinheiro que entrar. Uma vez por semana você compara com o banco e vê se esqueceu algo.")}</p>
      <button className="btn" disabled={!n}>{t("Empezar la cuenta", "Começar a conta")}</button>
    </form></Hoja>;
  if (!ver) return <Hoja titulo={t("¿Cuadra con tu banco?", "Bate com o seu banco?")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (cuadra(debe, n, MONEDAS[e.moneda].dec).bien) dejar(); else visto(); setVer(true); }}>
      <div className="debe"><span>{t("Según lo que anotaste, deberías tener", "Pelo que você registrou, deveria ter")}</span><b>{$(debe)}</b></div>
      <Numero grande id="cuenta-real" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("¿Cuánto tenés de verdad?", "Quanto você tem de verdade?")} ayuda={ayuda} />
      <button className="btn">{t("Comparar", "Comparar")}</button>
    </form></Hoja>;
  const dif = $(Math.abs(r.dif)), reiniciar = () => { dejar(); avisar(t("Listo, sigo desde lo que tenés de verdad", "Pronto, continuo a partir do que você tem de verdade")); onCerrar(); };
  return <Hoja titulo={r.bien ? t("¡Purete!", "Mandou bem!") : r.dif < 0 ? t("Se te pasó algo", "Faltou registrar algo") : t("Tenés de más", "Está sobrando")} onCerrar={onCerrar}><div className="embogue">
    <Robot animo={r.bien ? "feliz" : "piensa"} size={118} />
    {r.bien ? <><h3>{t("Cuadra con tu banco", "Bateu com o seu banco")}</h3><p>{t("Anotaste todo. Sabés exactamente a dónde se va tu plata.", "Você registrou tudo. Sabe exatamente para onde vai seu dinheiro.")}</p><button className="btn" onClick={onCerrar}>{t("Seguir", "Continuar")}</button></>
      : r.dif < 0 ? <><h3>{t(`Te falta anotar ${dif}`, `Falta registrar ${dif}`)}</h3><p>{t("Esa plata salió y no está en Tataí. ¿Te acordás en qué fue?", "Esse dinheiro saiu e não está no Tataí. Lembra com o que foi?")}</p>
        <button className="btn" onClick={() => { onCerrar(); abrirMov({ monto: -r.dif }); }}>{t("Sí, lo anoto", "Sim, vou registrar")}</button>
        <button className="btn sec" onClick={() => { guardarMov({ tipo: "g", cat: "otros", monto: -r.dif, fecha: hoy, nota: t("Gastos que no anoté", "Gastos que não registrei") }); onCerrar(); }}>{t("No me acuerdo, sumalo a Otros", "Não lembro, some em Outros")}</button></>
      : <><h3>{t(`Hay ${dif} más de lo que anotaste`, `Há ${dif} a mais do que você registrou`)}</h3><p>{t("Puede ser plata que te entró y no anotaste, o un gasto cargado dos veces.", "Pode ser dinheiro que entrou e você não registrou, ou um gasto lançado duas vezes.")}</p>
        <button className="btn" onClick={() => { onCerrar(); abrirMov({ tipo: "i", cat: "otro_i", monto: r.dif }); }}>{t("Me entró plata, la anoto", "Entrou dinheiro, vou registrar")}</button>
        <button className="btn sec" onClick={() => { onCerrar(); ir("gastos"); }}>{t("Revisar mis gastos", "Revisar meus gastos")}</button></>}
    {!r.bien && <button className="enlace" onClick={reiniciar}>{t("Dejarlo así y seguir desde lo que tengo", "Deixar assim e continuar com o que tenho")}</button>}
  </div></Hoja>;
}
const contarCaja = (movs, n, cobro) => ({ n, neto: movs.filter((m) => !m.del).reduce((s, m) => s + (m.tipo === "i" ? m.monto : -m.monto), 0), cobro });

export default function Cuadrar({ falta }) {
  const { e, movs, t, hoy } = useHendy(), [ver, setVer] = useState(false), c = e.cuenta, d = c ? diasDe(c.visto, hoy) : 0, x = c && esperado(c, movs, e.metas);
  return <section className="panel todo caja-hoy"><span className="icat"><Landmark size={20} /></span><div>
    {!c ? <><h2>{t("¿Cuánta plata tenés hoy?", "Quanto dinheiro você tem hoje?")}</h2><p>{t("Cargala una vez y te llevo la cuenta. Después la comparás con tu banco.", "Informe uma vez e eu acompanho a conta. Depois você compara com o banco.")}</p></>
      : <><h2>{t("Deberías tener ", "Você deveria ter ")}{plata(x, e.moneda)}</h2><p>{d >= 7 ? t(`Hace ${d} días que no comparás con tu banco. ¿Lo vemos?`, `Faz ${d} dias que você não compara com o banco. Vamos ver?`) : t(`Comparaste el ${fechaCorta(c.visto)}. Hacelo una vez por semana.`, `Você comparou em ${fechaCorta(c.visto)}. Faça isso uma vez por semana.`)}</p></>}
    <div className="acciones"><button className={"btn" + (c && d < 7 ? " sec" : "")} onClick={() => setVer(true)}>{c ? t("Comparar con mi banco", "Comparar com meu banco") : t("Cargar mi plata", "Informar meu dinheiro")}</button></div></div>
    {ver && <HojaCuadrar falta={falta} onCerrar={() => setVer(false)} />}</section>;
}
