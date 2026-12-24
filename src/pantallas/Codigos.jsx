// Solo para el dueño: cobrar, generar códigos y ver quién pagó. La base rechaza a cualquier otra cuenta.
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useHendy, PRO } from "../ctx.js";
import { Segmentos, Texto } from "../componentes.jsx";
import { rpc } from "../lib/nube.js";

const DATOS = "hendy_datos_cobro";
const dia = (x) => new Date(x).toLocaleDateString("es-PY", { day: "numeric", month: "short" });
export default function Codigos() {
  const { ir, cuenta, abrirCuenta, avisar } = useHendy();
  const [nom, setNom] = useState(""), [tel, setTel] = useState(""), [cod, setCod] = useState(null), [p, setP] = useState(null), [c, setC] = useState(false), [err, setErr] = useState(""), [dias, setDias] = useState(30);
  const anual = dias === 365, precio = anual ? PRO.anual : PRO.precio, dura = anual ? "un año" : "30 días";
  const [datos, setDatos] = useState(() => { try { return localStorage.getItem(DATOS) || ""; } catch { return ""; } });
  const ver = () => rpc("panel").then(setP).catch(() => setErr("No se pudo leer el resumen."));
  useEffect(() => { if (cuenta?.dueno) ver(); }, [cuenta?.dueno]);
  if (!cuenta?.dueno) return <div className="ancho lectura"><h1>Códigos Pro</h1><p>Esta página es solo para el dueño de Hendy.</p>{!cuenta && <button className="btn" onClick={abrirCuenta}>Entrar con mi correo</button>}</div>;
  const hola = `¡Hola${nom.trim() ? ", " + nom.trim() : ""}! `;
  const m1 = `${hola}Gracias por sumarte a Hendy Pro 🔥\n\nSon Gs. ${precio} por ${dura}, sin renovación automática. Podés transferir a:\n\n${datos.trim() || "[tus datos]"}\n\nCuando la hagas, mandame el comprobante por acá. Apenas la vea acreditada te paso tu código.`;
  const m2 = cod && `${hola}Ya vi tu pago, gracias. Este es tu código por ${dura}:\n\n${cod.codigo}\n\nPara activarlo:\n1. Abrí hendy.lat en tu teléfono.\n2. Tocá el ícono de persona, arriba a la derecha, y después "Conocer Hendy Pro".\n3. Entrá con tu correo si todavía no lo hiciste.\n4. Pegá el código y tocá Activar.\n\nSirve una sola vez, hasta el ${dia(cod.vence)}. Cualquier duda, escribime.`;
  const generar = async () => { setC(true); setErr(""); try { setCod(await rpc("crear_codigo", { p_para: nom.trim(), p_dias: dias })); ver(); } catch { setErr("No se pudo generar. Probá de nuevo."); } setC(false); };
  const msj = (m) => <><p className="mensaje">{m}</p><button className="btn" onClick={() => navigator.clipboard.writeText(m).then(() => avisar("Mensaje copiado"), () => avisar("No se pudo copiar"))}>Copiar mensaje</button> <a className="btn sec" target="_blank" rel="noreferrer" href={"https://wa.me/" + tel.replace(/\D/g, "") + "?text=" + encodeURIComponent(m)}>Abrir en WhatsApp</a></>;
  return <div className="ancho lectura codigos"><button className="enlace" onClick={() => ir("perfil")}><ArrowLeft size={18} />Perfil</button><h1>Códigos Pro</h1>
    {p && <div className="tres"><div><span>Cuentas</span><strong>{p.cuentas}</strong></div><div><span>Pagan Pro</span><strong>{p.pro}</strong></div><div><span>Probando</span><strong>{p.regalo}</strong></div></div>}
    {p && <p className="nota mt">Preguntas al Coach este mes, solo de quienes tienen cuenta: {p.preguntas}.</p>}
    <h2>1. Te piden Pro</h2><Segmentos etiqueta="Plan" valor={dias} onCambio={(d) => { setDias(d); setCod(null); }} opciones={[[30, "30 días, Gs. " + PRO.precio], [365, "Un año, Gs. " + PRO.anual]]} /><Texto id="cp-nom" etiqueta="Nombre de la persona" valor={nom} onCambio={(x) => { setNom(x); setCod(null); }} maxLength={60} /><Texto id="cp-tel" etiqueta="Su WhatsApp, con código de país (opcional)" inputMode="tel" placeholder="595981123456" valor={tel} onCambio={setTel} />
    <label className="campo" htmlFor="cp-dat"><span className="et">Tus datos para transferir</span><textarea id="cp-dat" rows={4} value={datos} placeholder={"Banco:\nTitular:\nCI o RUC:\nCuenta o alias:"} onChange={(ev) => { setDatos(ev.target.value); try { localStorage.setItem(DATOS, ev.target.value); } catch { /* sin acceso */ } }} /><small>Se guardan solo en este navegador.</small></label>{msj(m1)}
    <h2>2. Entró la transferencia</h2><p>Confirmalo en tu banco, no por la captura.</p>{err && <p className="alerta" role="alert">{err}</p>}
    {m2 ? <><p className="gancho">{cod.codigo}</p>{msj(m2)}</> : <button className="btn" disabled={c || !nom.trim()} onClick={generar}>{nom.trim() ? `Generar código de ${dura} para ${nom.trim()}` : "Poné el nombre para generar"}</button>}
    {p?.codigos.length > 0 && <><h2>Últimos códigos</h2>{p.codigos.map((x, i) => <div className="fila" key={i}><span><b>{x.para || "Sin nombre"}</b><small>{x.codigo}, {x.dias === 365 ? "un año" : (x.dias || 30) + " días"}, creado el {dia(x.creado)}</small></span><strong>{x.canjeado ? "Usado" : new Date(x.vence) < new Date() ? "Venció" : "Sin usar"}</strong></div>)}</>}
  </div>;
}
