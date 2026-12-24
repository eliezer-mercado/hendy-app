import { useEffect, useRef, useState } from "react";
import { Delete, Fingerprint, UserRound } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja, Marca, Segmentos, Texto } from "../componentes.jsx";
import { activarHuella, hayHuella, leerPin, ponerPin, probarHuella, probarPin, quitarHuella, quitarPin } from "../lib/pin.js";
import { entrar, pedirCodigo, sesion } from "../lib/nube.js";
import { irAPerfil, perfiles } from "../lib/estado.js";

const LARGO = 4;
function Teclado({ alCompletar, ocupado, huella }) {
  const { t } = useHendy();
  const [p, setP] = useState(""), ref = useRef("");
  const poner = (v) => { ref.current = v; setP(v); };
  const tocar = (n) => { if (ocupado || ref.current.length >= LARGO) return; const x = ref.current + n; poner(x); if (x.length === LARGO) alCompletar(x).then((sigue) => sigue !== true && poner("")); };
  const fn = useRef(tocar); fn.current = tocar;
  useEffect(() => { const f = (ev) => { if (/^\d$/.test(ev.key)) fn.current(ev.key); else if (ev.key === "Backspace") poner(ref.current.slice(0, -1)); }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, []);
  return <><p className="puntos-pin" role="status" aria-label={t(`${p.length} de ${LARGO} números`, `${p.length} de ${LARGO} números`)}>{Array.from({ length: LARGO }, (_, i) => <i key={i} className={i < p.length ? "on" : ""} />)}</p>
    <div className="teclado">{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <button type="button" key={n} disabled={ocupado} onClick={() => tocar(String(n))}>{n}</button>)}
      {huella ? <button type="button" onClick={huella} aria-label={t("Usar huella o cara", "Usar digital ou rosto")}><Fingerprint size={28} /></button> : <span />}<button type="button" disabled={ocupado} onClick={() => tocar("0")}>0</button><button type="button" onClick={() => poner(ref.current.slice(0, -1))} aria-label={t("Borrar", "Apagar")}><Delete size={24} /></button></div></>;
}

export default function Bloqueo({ alAbrir }) {
  const { e, t, borrarTodo } = useHendy();
  const [err, setErr] = useState(""), [resta, setResta] = useState(() => Math.max(0, Math.ceil(((leerPin()?.hasta || 0) - Date.now()) / 1000))), [olvido, setOlvido] = useState(""), [cod, setCod] = useState(""), [c, setC] = useState(false);
  const s = sesion(), conHuella = !!leerPin()?.huella, otros = perfiles().filter((p) => !p.activo && p.nombre);
  useEffect(() => { if (!resta) return; const id = setTimeout(() => setResta(resta - 1), 1000); return () => clearTimeout(id); }, [resta]);
  const probar = async (pin) => { const r = await probarPin(pin); if (r.ok) { alAbrir(); return true; } setErr(r.espera ? "" : t("Ese no es tu PIN.", "Esse não é seu PIN.")); setResta(r.espera || 0); };
  const huella = () => probarHuella().then(alAbrir).catch(() => setErr(t("No se reconoció. Usá tu PIN.", "Não foi reconhecido. Use seu PIN.")));
  const conCorreo = async (f, mal) => { setC(true); setErr(""); try { await f(); } catch (x) { setErr(x.codigo === "sin_conexion" ? t("Sin conexión. Probá de nuevo.", "Sem conexão. Tente de novo.") : x.codigo === "servicio" ? t("El servicio de correos está demorado. Probá en unos minutos.", "O serviço de e-mails está lento. Tente em alguns minutos.") : x.codigo === "espera" ? t("Esperá un minuto y probá de nuevo.", "Espere um minuto e tente de novo.") : mal); } setC(false); };
  return <main className="bloqueo"><Marca size={52} />
    {!olvido ? <><h1>{t("Hola", "Olá")}{e.nombre ? ", " + e.nombre.split(" ")[0] : ""}</h1><p>{t("Escribí tu PIN", "Digite seu PIN")}</p><Teclado alCompletar={probar} ocupado={resta > 0} huella={conHuella ? huella : null} />
      <p className="alerta" role="alert">{resta > 0 ? t(`Muchos intentos. Esperá ${resta} s.`, `Muitas tentativas. Espere ${resta} s.`) : err}</p>
      <button className="enlace" onClick={() => { setOlvido("pedir"); setErr(""); }}>{t("Olvidé mi PIN", "Esqueci meu PIN")}</button>
      {otros.length > 0 && <div className="chips">{otros.map((p) => <button key={p.id} onClick={() => irAPerfil(p.id)}><UserRound size={16} /> {t("Entrar como ", "Entrar como ")}{p.nombre}</button>)}</div>}</>
      : s ? <form onSubmit={(ev) => { ev.preventDefault(); conCorreo(async () => { await entrar(s.correo, cod.replace(/\D/g, ""), { e }); quitarPin(); alAbrir(); }, t("Ese código no es correcto o ya venció.", "Esse código está errado ou já venceu.")); }}><h1>{t("Recuperar el acceso", "Recuperar o acesso")}</h1>
        {olvido === "pedir" ? <><p>{t("Te mandamos un código a ", "Enviamos um código para ")}<b>{s.correo}</b>{t(" y sacamos el PIN. Tus datos quedan igual.", " e tiramos o PIN. Seus dados continuam iguais.")}</p><button type="button" className="btn" disabled={c} onClick={() => conCorreo(async () => { await pedirCodigo(s.correo); setOlvido("codigo"); }, t("No se pudo mandar. Probá en un rato.", "Não foi possível enviar. Tente daqui a pouco."))}>{t("Mandame el código", "Envie o código")}</button></>
          : <><Texto id="pin-codigo" inputMode="numeric" autoComplete="one-time-code" maxLength={12} etiqueta={t("Código que te llegó al correo", "Código que chegou no e-mail")} valor={cod} onCambio={setCod} /><button className="btn" disabled={c || cod.replace(/\D/g, "").length < 6}>{t("Entrar y sacar el PIN", "Entrar e tirar o PIN")}</button></>}
        {err && <p className="alerta" role="alert">{err}</p>}<button type="button" className="enlace" onClick={() => { setOlvido(""); setErr(""); }}>{t("Volver", "Voltar")}</button></form>
      : <><h1>{t("Recuperar el acceso", "Recuperar o acesso")}</h1><p>{t("Este perfil no tiene cuenta, así que no hay forma de comprobar que sos vos. La única salida es borrar los datos de este perfil y empezar de cero.", "Este perfil não tem conta, então não há como confirmar que é você. A única saída é apagar os dados deste perfil e começar do zero.")}</p><button className="btn peligro" onClick={() => { quitarPin(); borrarTodo(); alAbrir(); }}>{t("Borrar mis datos y entrar", "Apagar meus dados e entrar")}</button><button className="enlace" onClick={() => setOlvido("")}>{t("Volver", "Voltar")}</button></>}
  </main>;
}

export function AjustePin() {
  const { e, t, cuenta, avisar } = useHendy();
  const [p, setP] = useState(leerPin), [hoja, setHoja] = useState(""), [uno, setUno] = useState(""), [err, setErr] = useState(""), [puede, setPuede] = useState(false);
  useEffect(() => { hayHuella().then(setPuede); }, []);
  const cerrar = () => { setHoja(""); setUno(""); setErr(""); setP(leerPin()); };
  const paso = async (x) => {
    setErr("");
    if (hoja === "sacar") { const r = await probarPin(x); if (!r.ok) return setErr(r.espera ? t(`Esperá ${r.espera} s.`, `Espere ${r.espera} s.`) : t("Ese no es tu PIN.", "Esse não é seu PIN.")); quitarPin(); avisar(t("PIN sacado", "PIN removido")); return cerrar(); }
    if (!uno) return setUno(x);
    if (uno !== x) { setUno(""); return setErr(t("No coinciden. Empezá de nuevo.", "Não coincidem. Comece de novo.")); }
    await ponerPin(x); avisar(t("PIN activado", "PIN ativado")); cerrar();
  };
  const huella = async (si) => { try { si ? await activarHuella(e.nombre) : quitarHuella(); setP(leerPin()); } catch { avisar(t("El teléfono no dejó activar la huella.", "O celular não deixou ativar a digital.")); } };
  return <><h3 className="mt">{t("Bloqueo con PIN", "Bloqueio com PIN")}</h3><p className="nota">{t("Lo pide al abrir Hendy, o al volver después de un minuto. Es para que nadie mire tus números si agarra tu teléfono.", "Pede ao abrir a Hendy, ou ao voltar depois de um minuto. É para ninguém ver seus números se pegar seu celular.")}</p>
    <button className="btn sec" onClick={() => setHoja(p ? "sacar" : "poner")}>{p ? t("Sacar el PIN", "Tirar o PIN") : t("Poner un PIN", "Colocar um PIN")}</button>
    {p && puede && <><span className="et mt">{t("Entrar con huella o cara", "Entrar com digital ou rosto")}</span><Segmentos etiqueta={t("Huella o cara", "Digital ou rosto")} valor={!!p.huella} onCambio={huella} opciones={[[false, t("No", "Não")], [true, t("Sí", "Sim")]]} /></>}
    {hoja && <Hoja titulo={hoja === "sacar" ? t("Escribí tu PIN actual", "Digite seu PIN atual") : uno ? t("Repetilo", "Repita") : t("Elegí 4 números", "Escolha 4 números")} onCerrar={cerrar}><div className="bloqueo"><Teclado key={hoja + uno} alCompletar={paso} /><p className="alerta" role="alert">{err}</p>{hoja === "poner" && !cuenta && <p className="nota">{t("Ojo: sin una cuenta, si lo olvidás no se puede recuperar.", "Atenção: sem uma conta, se esquecer não dá para recuperar.")}</p>}</div></Hoja>}</>;
}
