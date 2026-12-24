import { useState } from "react";
import { useHendy, PRO } from "../ctx.js";
import { Hoja, Texto } from "../componentes.jsx";
import { borrarCuenta, entrar, pedirCodigo, rpc, salir } from "../lib/nube.js";

export default function Cuenta({ onCerrar }) {
  const { t, e, movs, demo, cuenta, setCuenta, sync, sincro, avisar, salirDemo } = useHendy();
  const [correo, setCorreo] = useState(""), [cod, setCod] = useState(""), [enviado, setEnviado] = useState(false), [c, setC] = useState(false), [err, setErr] = useState(""), [seguro, setSeguro] = useState(false);
  const TXT = {
    sin_conexion: t("Sin conexión. Probá de nuevo.", "Sem conexão. Tente de novo."), espera: t("Ya te mandamos uno hace poco. Esperá un minuto y probá de nuevo.", "Já enviamos um há pouco. Espere um minuto e tente de novo."),
    servicio: enviado ? t("El servicio está demorado. Probá de nuevo en unos minutos.", "O serviço está lento. Tente de novo em alguns minutos.") : t("El servicio de correos está demorado. No es tu correo: probá de nuevo en unos minutos. Tus datos siguen en este teléfono.", "O serviço de e-mails está lento. Não é o seu e-mail: tente de novo em alguns minutos. Seus dados continuam neste celular."),
    otra_cuenta: t("Los datos de este perfil son de otra cuenta. Entrá con ese correo, o agregá otra persona desde Perfil.", "Os dados deste perfil são de outra conta. Entre com aquele e-mail, ou adicione outra pessoa no Perfil."),
    sesion_vencida: t("Tu sesión terminó. Volvé a entrar.", "Sua sessão terminou. Entre de novo."),
  };
  const hacer = async (f, otro) => { if (c) return; setC(true); setErr(""); try { await f(); } catch (x) { setErr(x.codigo === "otra_moneda" ? t(`Tu cuenta está en ${x.moneda} y este perfil en ${e.moneda}. Cambiá la moneda en Perfil a ${x.moneda} y volvé a entrar.`, `Sua conta está em ${x.moneda} e este perfil em ${e.moneda}. Mude a moeda no Perfil para ${x.moneda} e entre de novo.`) : TXT[x.codigo] || otro); } setC(false); };
  const mal = t("No se pudo. Probá en un rato.", "Não foi possível. Tente daqui a pouco.");
  const mandar = () => hacer(async () => { await pedirCodigo(correo.trim().toLowerCase()); setEnviado(true); setCod(""); }, t("No pudimos mandar el código. Revisá el correo.", "Não conseguimos enviar o código. Confira o e-mail."));
  const listo = () => hacer(async () => {
    await entrar(correo.trim().toLowerCase(), cod.replace(/\D/g, ""), demo ? { e: {}, movs: [] } : { e, movs });
    try { setCuenta(await rpc("mi_cuenta")); await sincro(); } catch (x) { if (x.codigo === "otra_moneda") { await salir(); setCuenta(null); } if (x.codigo !== "sin_conexion") throw x; }
    if (demo) salirDemo(); avisar(t("Entraste a tu cuenta", "Você entrou na sua conta")); onCerrar();
  }, t("Ese código no es correcto o ya venció.", "Esse código está errado ou já venceu."));

  if (cuenta) return <Hoja titulo={t("Tu cuenta", "Sua conta")} onCerrar={onCerrar}>
    <p><b>{cuenta.correo}</b></p>
    <p>{sync === "ok" ? t("Tus datos están guardados en tu cuenta. Entrá con este correo en otro teléfono y los vas a tener ahí.", "Seus dados estão salvos na sua conta. Entre com este e-mail em outro celular e eles estarão lá.") : sync === "va" ? t("Guardando tus datos...", "Salvando seus dados...") : sync === "otra_moneda" ? t("No se guardó: la moneda de este perfil es distinta a la de tu cuenta.", "Não foi salvo: a moeda deste perfil é diferente da sua conta.") : t("Hay cambios sin guardar en tu cuenta. En este teléfono están a salvo.", "Há mudanças que ainda não foram para sua conta. Neste celular estão a salvo.")}</p>
    {err && <p className="alerta" role="alert">{err}</p>}
    {seguro ? <><p>{t("Se borran tu correo, la copia de tus datos y tu plan Pro del servidor. Lo que está en este teléfono queda. No se puede deshacer.", "Apagamos do servidor seu e-mail, a cópia dos seus dados e seu plano Pro. O que está neste celular fica. Não dá para desfazer.")}</p>
      <button className="btn peligro" disabled={c} onClick={() => hacer(async () => { await borrarCuenta(); setCuenta(null); avisar(t("Cuenta eliminada", "Conta excluída")); onCerrar(); }, mal)}>{t("Sí, eliminar mi cuenta", "Sim, excluir minha conta")}</button><button className="btn sec" onClick={() => setSeguro(false)}>{t("Cancelar", "Cancelar")}</button></>
      : <><button className="btn" disabled={c || sync === "va"} onClick={() => hacer(() => sincro(), mal)}>{t("Guardar ahora", "Salvar agora")}</button>
        <button className="btn sec" disabled={c} onClick={() => hacer(async () => { await sincro(false).catch(() => {}); await salir(); setCuenta(null); avisar(t("Sesión cerrada. Tus datos siguen en este teléfono.", "Você saiu. Seus dados continuam neste celular.")); onCerrar(); }, mal)}>{t("Cerrar sesión", "Sair")}</button>
        <button className="btn sec peligro" onClick={() => setSeguro(true)}>{t("Eliminar mi cuenta", "Excluir minha conta")}</button></>}
  </Hoja>;

  return <Hoja titulo={enviado ? t("Revisá tu correo", "Confira seu e-mail") : t("Entrar o crear cuenta", "Entrar ou criar conta")} onCerrar={onCerrar}>
    {!enviado ? <form onSubmit={(ev) => { ev.preventDefault(); mandar(); }}>
      <p>{t("Sin contraseña: te mandamos un código al correo.", "Sem senha: enviamos um código para seu e-mail.")}</p>
      <Texto id="cta-correo" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" required etiqueta={t("Tu correo", "Seu e-mail")} valor={correo} onCambio={setCorreo} />
      <div className="medida"><h3>{t("Antes de seguir, qué se guarda", "Antes de seguir, o que é salvo")}</h3>
        <p>{t("Tu correo y una copia de lo que cargaste en Hendy (nombre, ingreso, gastos con sus notas, metas, deudas y avance) van a nuestro servidor, en Estados Unidos. La charla con el Coach no.", "Seu e-mail e uma cópia do que você cadastrou na Hendy (nome, renda, gastos com notas, metas, dívidas e progresso) vão para nosso servidor, nos Estados Unidos. A conversa com o Coach não.")}</p>
        <p>{t("No lo vendemos ni lo compartimos. Podés eliminar tu cuenta cuando quieras, y sin cuenta Hendy funciona igual.", "Não vendemos nem compartilhamos. Você pode excluir sua conta quando quiser, e sem conta a Hendy funciona igual.")}</p></div>
      <p className="nota mt">{t(`La primera vez probás Pro ${PRO.regalo} días gratis. No se cobra nada al terminar.`, `Na primeira vez você testa o Pro ${PRO.regalo} dias grátis. Nada é cobrado no final.`)}</p>
      {err && <p className="alerta" role="alert">{err}</p>}<button className="btn" disabled={c || !correo.includes("@")}>{c ? t("Enviando...", "Enviando...") : t("Acepto, mandame el código", "Aceito, envie o código")}</button></form>
      : <form onSubmit={(ev) => { ev.preventDefault(); listo(); }}>
        <p>{t("Mandamos un código a ", "Enviamos um código para ")}<b>{correo}</b>. {t("Si no lo ves, mirá en spam.", "Se não aparecer, veja no spam.")}</p>
        <Texto id="cta-codigo" inputMode="numeric" autoComplete="one-time-code" maxLength={12} etiqueta={t("Código", "Código")} valor={cod} onCambio={setCod} />
        {err && <p className="alerta" role="alert">{err}</p>}<button className="btn" disabled={c || cod.replace(/\D/g, "").length < 6}>{c ? t("Entrando...", "Entrando...") : t("Entrar", "Entrar")}</button>
        <button type="button" className="btn sec" disabled={c} onClick={mandar}>{t("Mandar otro código", "Enviar outro código")}</button><button type="button" className="enlace" onClick={() => { setEnviado(false); setErr(""); }}>{t("Cambiar el correo", "Mudar o e-mail")}</button></form>}
  </Hoja>;
}
