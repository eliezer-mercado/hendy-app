// Solo para el dueño: crear códigos para organizaciones y sacar el informe del mes. La base rechaza a cualquier otra cuenta.
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Segmentos, Texto } from "../componentes.jsx";
import { rpc } from "../lib/nube.js";
import { mesDe, sumarMeses } from "../lib/fecha.js";
import { COMO, costoIA, FIRMA, informeTexto, limpiar, mesLargo, MINIMO, NOTA, renglones } from "../lib/grupos.js";

const TIPOS = [["cooperativa", "Cooperativa"], ["empresa", "Empresa"], ["universidad", "Universidad"]];
const us = (n) => "US$ " + n.toLocaleString("es-PY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Grupos() {
  const { ir, sub, hoy, cuenta, abrirCuenta, avisar } = useHendy();
  const [d, setD] = useState(null), [err, setErr] = useState(""), [nom, setNom] = useState(""), [tipo, setTipo] = useState("cooperativa"), [c, setC] = useState(false), [mes, setMes] = useState(mesDe(hoy)), [i, setI] = useState(null);
  const g = d?.grupos.find((x) => x.id.slice(0, 8) === sub);
  const ver = () => rpc("mis_grupos").then((x) => { setD(x); setErr(""); }).catch(() => setErr("No se pudieron leer los grupos. Probá de nuevo en un rato."));
  useEffect(() => { if (cuenta?.dueno) ver(); }, [cuenta?.dueno]);
  useEffect(() => { setI(null); if (!g) return; let vivo = true; rpc("informe_grupo", { p_id: g.id, p_mes: mes }).then((x) => vivo && setI(x)).catch(() => vivo && setErr("No se pudo armar el informe. Probá de nuevo.")); return () => { vivo = false; }; }, [g?.id, mes]);
  if (!cuenta?.dueno) return <div className="ancho lectura"><h1>Grupos</h1><p>Esta página es solo para el dueño de Tataí.</p>{!cuenta && <button className="btn" onClick={abrirCuenta}>Entrar con mi correo</button>}</div>;
  const hacer = async (f) => { if (c) return; setC(true); setErr(""); try { await f(); await ver(); } catch { setErr("No se pudo. Probá de nuevo."); } setC(false); };
  const copiar = (m, que) => navigator.clipboard.writeText(m).then(() => avisar(que + " copiado"), () => avisar("No se pudo copiar"));

  if (g) {
    const link = location.origin + "/#pro-" + limpiar(g.codigo), m = `Te invitamos a usar Tataí Pro gratis por 60 días. Es una app para ordenar tu plata y aprender a manejarla.\n\n1. Abrí este link: ${link}\n2. Contestá las 3 preguntas del comienzo.\n3. Entrá con tu correo y tocá "Acepto y activo Pro".\n\nSi te pide un código, es ${g.codigo}.\n\n${g.nombre} recibe solo totales del grupo. Nunca ve tu nombre, tus montos ni tus deudas.`;
    const meses = [0, 1, 2, 3, 4, 5].map((n) => sumarMeses(mesDe(hoy), -n)).filter((x) => x >= g.desde), txt = i && !i.error && informeTexto(i);
    return <div className="ancho lectura codigos"><button className="enlace noimp" onClick={() => ir("grupos")}><ArrowLeft size={18} />Todos los grupos</button>
      <div className="noimp"><h1>{g.nombre}</h1><p className="gancho">{g.codigo}</p><p>{g.canjes} de {g.cupo} lugares usados. {g.cerrado ? "Cerrado: no entra nadie más." : g.canjes >= g.cupo ? "Completo." : "Abierto a nuevas personas."}</p>
        <h2>Invitación para el grupo</h2><p className="mensaje">{m}</p><button className="btn" onClick={() => copiar(m, "Mensaje")}>Copiar mensaje</button> <a className="btn sec" target="_blank" rel="noreferrer" href={"https://wa.me/?text=" + encodeURIComponent(m)}>Abrir en WhatsApp</a>
        <button className="btn sec" disabled={c} onClick={() => hacer(() => rpc("cerrar_grupo", { p_id: g.id, p_cerrado: !g.cerrado }))}>{g.cerrado ? "Volver a abrir" : "Cerrar a nuevas personas"}</button>
        <h2>Informe del mes</h2><div className="chips">{meses.map((x) => <button key={x} aria-pressed={x === mes} onClick={() => setMes(x)}>{mesLargo(x)}</button>)}</div></div>
      {err && <p className="alerta" role="alert">{err}</p>}
      {!i ? <p>Armando el informe...</p> : i.error ? <p>No hay datos de ese mes.</p> : <><article className="informe"><small>Informe de Tataí</small><h2>{i.nombre}</h2><p>{mesLargo(i.mes)}{i.parcial && ", mes en curso"}</p>
        {i.pocos ? <p>Todavía hay menos de {MINIMO} personas registradas, así que no se muestran datos.</p> : renglones(i).map(([tit, l]) => <section key={tit}><h3>{tit}</h3>{l.length ? <dl>{l.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl> : <p>Todavía no hay semanas para mostrar.</p>}</section>)}
        {!i.pocos && <small>{COMO}</small>}<small>{NOTA}</small><small>{FIRMA}</small></article>
        <div className="noimp"><button className="btn" onClick={() => copiar(txt, "Informe")}>Copiar como texto</button> <button className="btn sec" onClick={() => print()}>Imprimir o guardar en PDF</button></div></>}
    </div>;
  }
  return <div className="ancho lectura codigos"><button className="enlace" onClick={() => ir("perfil")}><ArrowLeft size={18} />Perfil</button><h1>Grupos</h1><p>Un código por organización: hasta 200 personas, con Pro por 60 días para cada una desde que lo activa.</p>
    {err && <p className="alerta" role="alert">{err}</p>}
    <h2>Nuevo grupo</h2><Texto id="gr-nom" etiqueta="Nombre de la organización" ayuda="Así lo va a ver cada persona." valor={nom} onCambio={setNom} maxLength={80} /><Segmentos etiqueta="Tipo" valor={tipo} onCambio={setTipo} opciones={TIPOS} />
    <button className="btn" disabled={c || nom.trim().length < 2} onClick={() => hacer(async () => { const x = await rpc("crear_grupo", { p_nombre: nom.trim(), p_tipo: tipo }); setNom(""); ir("grupos", x.id.slice(0, 8)); })}>Crear código</button>
    {d?.grupos.length > 0 && <><h2>Tus grupos</h2>{d.grupos.map((x) => <button className="fila" key={x.id} onClick={() => ir("grupos", x.id.slice(0, 8))}><span><b>{x.nombre}</b><small>{x.codigo}{x.cerrado ? ", cerrado" : ""}</small></span><strong>{x.canjes}/{x.cupo}</strong></button>)}</>}
    {d && <><h2>Costo del Coach este mes</h2>{d.coach.entrada > 0 ? <p>{us(costoIA(d.coach.entrada, d.coach.salida))} por {d.coach.preguntas} preguntas, sumando a todas las cuentas. Es lo medido en la app; la factura de Anthropic es la que vale.</p> : <p>Todavía no hay preguntas medidas este mes.</p>}</>}
  </div>;
}
