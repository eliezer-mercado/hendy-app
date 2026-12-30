import { useState } from "react";
import Anillo from "../Anillo.jsx";
import { CalendarClock, CalendarPlus, Check, Pencil, Plus } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja, IconoCat, Numero, Segmentos, Texto, Vacio } from "../componentes.jsx";
import { CATEGORIAS } from "../data/categorias.js";
import { empezo, proximaCuota, vencimientos } from "../lib/calculos.js";
import { plata } from "../lib/dinero.js";
import { avisoPrevio, fechaCorta, mesDe, nombreMes, sumarMeses } from "../lib/fecha.js";
import { nuevoId } from "../lib/estado.js";
import { bajar, calendario, enlaceGoogle, esApple, reglaMensual } from "../lib/archivos.js";
import { HojaPago } from "./Plan.jsx";

const cuando = (v, t) => (v.pagado ? t("Pagado este mes", "Pago neste mês") : v.faltan < -1 ? t(`Venció hace ${-v.faltan} días`, `Venceu há ${-v.faltan} dias`) : v.faltan === -1 ? t("Venció ayer", "Venceu ontem") : v.faltan === 0 ? t("Vence hoy", "Vence hoje") : v.faltan === 1 ? t("Vence mañana", "Vence amanhã") : t(`Vence el ${v.dia}, en ${v.faltan} días`, `Vence no dia ${v.dia}, em ${v.faltan} dias`));

function HojaFijo({ fijo, onCerrar }) {
  const { e, set, t, hoy, avisar } = useHendy();
  const [f, setF] = useState(() => ({ nombre: "", monto: 0, cat: "servicios", dia: Number(hoy.slice(8, 10)), ...fijo })), [ya, setYa] = useState(fijo?.listo === mesDe(hoy));
  const pon = (x) => setF((v) => ({ ...v, ...x })), ok = f.nombre.trim() && f.monto > 0 && f.dia >= 1 && f.dia <= 31;
  const guardar = (ev) => { ev.preventDefault(); if (!ok) return; const { listo, ...r } = f, x = { ...r, nombre: f.nombre.trim(), ...(ya ? { listo: mesDe(hoy) } : {}) }; set((s) => ({ fijos: f.id ? s.fijos.map((y) => (y.id === f.id ? x : y)) : [...s.fijos, { ...x, id: nuevoId() }] })); onCerrar(); };
  return <Hoja titulo={f.id ? t("Editar gasto fijo", "Editar gasto fixo") : t("Nuevo gasto fijo", "Novo gasto fixo")} onCerrar={onCerrar}>
    <form onSubmit={guardar}>
      {!f.id && <div className="chips">{[["Alquiler", "Aluguel", "casa"], ["Luz", "Luz", "servicios"], ["Agua", "Água", "servicios"], ["Internet", "Internet", "servicios"], ["Celular", "Celular", "servicios"], ["Colegio", "Escola", "educacion"], ["Gimnasio", "Academia", "salud"], ["Streaming", "Streaming", "salidas"]].map(([a, b, cat]) => <button type="button" key={a} onClick={() => pon({ nombre: t(a, b), cat })}>{t(a, b)}</button>)}</div>}
      <Texto id="fijo-nombre" etiqueta={t("¿Qué pagás?", "O que você paga?")} valor={f.nombre} onCambio={(nombre) => pon({ nombre })} maxLength={50} />
      <div className="par"><Numero id="fijo-monto" moneda valor={f.monto} onCambio={(monto) => pon({ monto })} etiqueta={t("Cuánto, más o menos", "Quanto, mais ou menos")} /><Numero id="fijo-dia" valor={f.dia} onCambio={(dia) => pon({ dia })} etiqueta={t("Día en que vence", "Dia do vencimento")} ayuda={f.dia > 31 ? t("Entre 1 y 31", "Entre 1 e 31") : ""} /></div>
      <span className="et">{t("Categoría", "Categoria")}</span><div className="cats" role="group" aria-label={t("Categoría", "Categoria")}>{CATEGORIAS.filter((c) => c.id !== "deudas").map((c) => <button type="button" key={c.id} aria-pressed={f.cat === c.id} onClick={() => pon({ cat: c.id })}><IconoCat id={c.id} />{c[e.lang]}</button>)}</div>
      <span className="et">{t("¿Y este mes?", "E neste mês?")}</span><Segmentos etiqueta={t("Este mes", "Neste mês")} valor={ya} onCambio={setYa} opciones={[[false, t("Falta pagarlo", "Falta pagar")], [true, t("Ya lo pagué", "Já paguei")]]} />
      <button className="btn" disabled={!ok}>{t("Guardar", "Salvar")}</button>
      {f.id && <button type="button" className="btn sec peligro" onClick={() => { const antes = e.fijos; set({ fijos: e.fijos.filter((x) => x.id !== f.id) }); avisar(t("Gasto fijo borrado", "Gasto fixo apagado"), () => set({ fijos: antes })); onCerrar(); }}>{t("Borrar gasto fijo", "Apagar gasto fixo")}</button>}
    </form></Hoja>;
}

function HojaPagar({ v, onCerrar }) {
  const { t, pagarFijo } = useHendy();
  const [n, setN] = useState(v.monto), [anotar, setAnotar] = useState(true);
  return <Hoja titulo={t("Pagué ", "Paguei ") + v.nombre} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!n) return; pagarFijo(v.origen, n, anotar); onCerrar(); }}>
      <Numero grande id="pagar-monto" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("¿Cuánto vino este mes?", "Quanto veio neste mês?")} />
      <span className="et">{t("¿Lo anoto en tus gastos?", "Anoto nos seus gastos?")}</span><Segmentos etiqueta={t("Anotar en gastos", "Anotar nos gastos")} valor={anotar} onCambio={setAnotar} opciones={[[true, t("Sí, anotalo", "Sim, anote")], [false, t("Ya lo anoté", "Já anotei")]]} />
      <button className="btn" disabled={!n}>{t("Listo, pagado", "Pronto, pago")}</button>
    </form></Hoja>;
}

// Lista con botón de pagar. La usan Inicio (solo lo próximo) y Plan (todo).
export function ListaPagos({ lista, alEditar }) {
  const { e, t } = useHendy();
  const [pago, setPago] = useState(null);
  return <>{lista.map((v) => <div key={v.tipo + v.id} className={"pago" + (v.pagado ? " hecho" : v.faltan < 0 ? " tarde" : "")}><IconoCat id={v.cat} /><span><b>{v.nombre}</b><small>{plata(v.monto, e.moneda)}. {cuando(v, t)}</small></span>
      {alEditar && v.tipo === "fijo" && <button className="redondo" onClick={() => alEditar(v.origen)} aria-label={t("Editar ", "Editar ") + v.nombre}><Pencil size={17} /></button>}
      {v.pagado ? <span className="tilde"><Check size={20} /></span> : <button className="btn chico" onClick={() => setPago(v)} aria-label={t("Pagar ", "Pagar ") + v.nombre}>{t("Pagar", "Pagar")}</button>}</div>)}
    {pago && (pago.tipo === "deuda" ? <HojaPago deuda={pago.origen} onCerrar={() => setPago(null)} /> : <HojaPagar v={pago} onCerrar={() => setPago(null)} />)}</>;
}

// Google Calendar recibe un evento por vez, así que va un botón por cada pago. El evento queda el día antes,
// porque desde el enlace no se puede elegir con cuánta anticipación avisa.
function HojaAvisos({ lista, alArchivo, onCerrar }) {
  const { t, hoy } = useHendy();
  const [hechos, setHechos] = useState([]);
  return <Hoja titulo={t("Avisarme un día antes", "Avisar um dia antes")} onCerrar={onCerrar}>
    <p className="nota">{t("Tocá cada pago. Se abre Google Calendar con todo escrito: revisá que diga que se repite todos los meses y tocá Guardar.", "Toque em cada pagamento. O Google Agenda abre com tudo preenchido: confira se repete todos os meses e toque em Salvar.")}</p>
    {lista.map((v) => {
      const dia = v.origen.dia, a = avisoPrevio(dia, hoy, v.pagado ? sumarMeses(mesDe(hoy), 1) + "-01" : v.fecha), ya = hechos.includes(v.id);
      return <a key={v.id} className="fila" target="_blank" rel="noreferrer" onClick={() => setHechos((h) => [...h, v.id])} href={enlaceGoogle({ titulo: t(`Vence el ${dia}: `, `Vence no dia ${dia}: `) + v.nombre, dia: a.dia, hora: "09:00", regla: a.regla })}>
        <IconoCat id={v.cat || "deudas"} /><span><b>{v.nombre}</b><small>{ya ? t("Abierto. Si no lo guardaste, tocá de nuevo.", "Aberto. Se não salvou, toque de novo.") : t(`Vence el ${dia}. Primer aviso: ${fechaCorta(a.dia)}`, `Vence no dia ${dia}. Primeiro aviso: ${fechaCorta(a.dia)}`)}</small></span>{ya ? <Check size={20} /> : <CalendarPlus size={20} />}</a>;
    })}
    <button className="enlace" onClick={alArchivo}>{t("Uso otro calendario (descarga un archivo)", "Uso outro calendário (baixa um arquivo)")}</button>
  </Hoja>;
}

export default function Fijos() {
  const { e, movs, t, hoy, avisar } = useHendy();
  const [ed, setEd] = useState(null), [avisos, setAvisos] = useState(false);
  const l = vencimientos(e, movs, hoy), falta = l.filter((v) => !v.pagado).reduce((s, v) => s + v.monto, 0), total = l.reduce((s, v) => s + v.monto, 0);
  const prox = l.find((v) => !v.pagado);
  const luego = e.deudas.filter((d) => d.dia > 0 && d.saldo > 0 && !empezo(d, mesDe(hoy))).map((d) => ({ id: d.id, nombre: d.nombre, monto: Math.min(d.min, d.saldo), fecha: proximaCuota(d, hoy), origen: d })).sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  const alCalendario = async () => { try { await bajar("tatai-vencimientos.ics", calendario([...l, ...luego].map((v) => ({ id: "fijo-" + v.id, titulo: t("Vence: ", "Vence: ") + v.nombre, dia: v.fecha, hora: "09:00", regla: reglaMensual(v.origen.dia), aviso: "-P1D" }))), "text/calendar"); avisar(t("Abrí el archivo descargado y tocá Guardar.", "Abra o arquivo baixado e toque em Salvar.")); } catch { avisar(t("No se pudo guardar el archivo.", "Não foi possível salvar o arquivo.")); } };
  return <>
    {!l.length ? <Vacio titulo={t("Lo que pagás todos los meses", "O que você paga todo mês")} texto={t("Alquiler, luz, internet, colegio. Cargalos una vez: Tataí te avisa antes de que venzan y aparta esa plata de lo que podés gastar hoy.", "Aluguel, luz, internet, escola. Cadastre uma vez: o Tataí avisa antes do vencimento e separa esse dinheiro do que você pode gastar hoje.")} /> : <>
      <section className="panel fijos"><div className="meta-cab"><Anillo pct={(l.filter((v) => v.pagado).length / l.length) * 100} size={104}><b>{l.filter((v) => v.pagado).length}/{l.length}</b><small>{t("pagos", "pagos")}</small></Anillo><div><p className="sube">{falta > 0 ? t(`Falta pagar en ${nombreMes(hoy, e.lang)}`, `Falta pagar em ${nombreMes(hoy, e.lang)}`) : t("Este mes ya pagaste todo", "Neste mês você já pagou tudo")}</p><p className="grandote">{plata(falta, e.moneda)}</p><small>{t("de", "de")} {plata(total, e.moneda)}</small></div></div>
        {prox && <div className={"prox" + (prox.faltan < 0 ? " mal" : "")}><CalendarClock size={22} /><p><small>{prox.faltan < 0 ? t("Se te pasó", "Passou do prazo") : t("Lo próximo", "O próximo")}</small><b>{prox.nombre}</b></p><p><b>{plata(prox.monto, e.moneda)}</b><small>{prox.faltan < 0 ? t(`venció el ${prox.dia}`, `venceu no dia ${prox.dia}`) : prox.faltan === 0 ? t("vence hoy", "vence hoje") : prox.faltan === 1 ? t("vence mañana", "vence amanhã") : t(`vence en ${prox.faltan} días`, `vence em ${prox.faltan} dias`)}</small></p></div>}
        <ListaPagos lista={l} alEditar={setEd} /></section>
      <p className="nota">{t("En las categorías que tienen gastos fijos, Tataí aparta solo lo que cargaste acá. Por eso conviene cargarlos todos.", "Nas categorias com gastos fixos, o Tataí separa só o que você cadastrou aqui. Por isso vale cadastrar todos.")}</p></>}
    <button className="btn" onClick={() => setEd({})}><Plus size={18} />{t("Agregar gasto fijo", "Adicionar gasto fixo")}</button>
    {l.length + luego.length > 0 && <button className="btn sec" onClick={() => (esApple() ? alCalendario() : setAvisos(true))}><CalendarPlus size={18} />{t("Avisarme un día antes, en mi calendario", "Avisar um dia antes, no meu calendário")}</button>}
    {luego.length > 0 && <p className="nota">{t("Empiezan más adelante y todavía no se suman: ", "Começam mais adiante e ainda não entram na conta: ")}{luego.map((v) => `${v.nombre}, ${plata(v.monto, e.moneda)} ${t("el", "em")} ${fechaCorta(v.fecha)}`).join("; ")}.</p>}
    {e.deudas.some((d) => d.saldo > 0 && !d.dia) && <p className="nota">{t("Para ver acá las cuotas de tus deudas, poneles la fecha de la próxima cuota en Deudas.", "Para ver aqui as parcelas das dívidas, coloque a data da próxima parcela em Dívidas.")}</p>}
    {avisos && <HojaAvisos lista={[...l, ...luego]} alArchivo={alCalendario} onCerrar={() => setAvisos(false)} />}
    {ed && <HojaFijo fijo={ed} onCerrar={() => setEd(null)} />}
  </>;
}
