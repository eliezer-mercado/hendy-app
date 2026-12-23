import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { useHendy, EN_ARTIFACT, PRO } from "../ctx.js";
import { Texto } from "../componentes.jsx";
import { rpc } from "../lib/nube.js";
import { iso } from "../lib/fecha.js";

export default function Pro() {
  const { e, t, ir, pro, proHasta, cuenta, setCuenta, abrirCuenta, avisar } = useHendy();
  const [cod, setCod] = useState(""), [err, setErr] = useState(""), [c, setC] = useState(false);
  const msg = t(`¡Hola! Quiero activar Hendy Pro (Gs. ${PRO.precio}) y pagar por transferencia. ¿Me pasás los datos? Mi nombre en la app es ${e.nombre}.`, `Olá! Quero ativar o Hendy Pro (Gs. ${PRO.precio}) e pagar por transferência. Pode me passar os dados? Meu nome no app é ${e.nombre}.`);
  const activar = async (ev) => {
    ev.preventDefault(); if (!cod.trim() || c) return; setC(true); setErr("");
    try {
      const d = await rpc("activar_codigo", { p_codigo: cod });
      if (!d.error) { setCuenta(d); avisar(t("Hendy Pro activado", "Hendy Pro ativado")); ir("academia"); }
      else setErr({ vencido: t("Este código venció. Pedí uno nuevo por WhatsApp.", "Este código venceu. Peça um novo pelo WhatsApp."), usado: t("Este código ya se usó. Cada uno sirve una sola vez.", "Este código já foi usado. Cada um vale uma única vez.") }[d.error] || t("Código inválido. Revisá que esté bien escrito.", "Código inválido. Confira se está certo."));
    } catch (x) { setErr(x.codigo === "sesion_vencida" || x.codigo === "sin_sesion" ? t("Tu sesión terminó. Volvé a entrar desde Perfil.", "Sua sessão terminou. Entre de novo pelo Perfil.") : t("Sin conexión. Probá de nuevo.", "Sem conexão. Tente de novo.")); }
    setC(false);
  };
  const v = iso(new Date(proHasta)).split("-").reverse().join("/");
  return <div className="ancho lectura"><button className="enlace" onClick={() => ir("perfil")}><ArrowLeft size={18} />{t("Perfil", "Perfil")}</button><h1>Hendy Pro</h1>
    {pro && <p className="gancho">{cuenta && !(cuenta.pro_hasta > Date.now()) && cuenta.regalo_hasta > Date.now() ? t("Lo estás probando gratis hasta el ", "Você está testando grátis até ") : t("Activo hasta el ", "Ativo até ")}{v}.</p>}
    <p className="grandote">Gs. {PRO.precio} <small>{t("por 30 días, sin renovación automática", "por 30 dias, sem renovação automática")}</small></p>
    <ul className="logros">{[t("Las 21 lecciones abiertas desde hoy", "As 21 lições abertas desde hoje"), t(`${PRO.coach} preguntas al Coach por mes`, `${PRO.coach} perguntas ao Coach por mês`), t("El análisis de cada cierre de mes y el plan del siguiente", "A análise de cada fechamento de mês e o plano do seguinte"), t("Una lección a medida cada mes, con tus números", "Uma lição sob medida por mês, com seus números")].map((x) => <li className="ok" key={x}><Check size={18} />{x}</li>)}</ul>
    <h2>{t("1. Pagá por transferencia", "1. Pague por transferência")}</h2><p>{t("Escribime y te paso los datos para transferir. Cuando mandes el comprobante, te envío tu código.", "Escreva e eu passo os dados para transferir. Quando mandar o comprovante, envio seu código.")}</p><a className="btn" target="_blank" rel="noreferrer" href={"https://wa.me/" + PRO.whatsapp + "?text=" + encodeURIComponent(msg)}>{t("Pedir los datos por WhatsApp", "Pedir os dados no WhatsApp")}</a>
    <h2>{t("2. Ingresá tu código", "2. Digite seu código")}</h2>
    {EN_ARTIFACT ? <p className="nota">{t("Los códigos se activan en hendy.lat. Esta es la versión de prueba.", "Os códigos são ativados em hendy.lat. Esta é a versão de teste.")}</p> : !cuenta ? <><p>{t("El código se activa en tu cuenta, así tu Pro te sigue si cambiás de teléfono.", "O código é ativado na sua conta, assim seu Pro acompanha você se trocar de celular.")}</p><button className="btn sec" onClick={abrirCuenta}>{t("Entrar con mi correo", "Entrar com meu e-mail")}</button><p className="nota">{t(`Si es tu primera vez, además probás Pro ${PRO.regalo} días gratis, con ${PRO.coachRegalo} preguntas al Coach.`, `Se for sua primeira vez, você ainda testa o Pro ${PRO.regalo} dias grátis, com ${PRO.coachRegalo} perguntas ao Coach.`)}</p></> : <form onSubmit={activar}><Texto id="pro-codigo" valor={cod} onCambio={(x) => { setCod(x.toUpperCase()); setErr(""); }} placeholder="HND-XXXX-XXXX-XXXX-XXXX" autoCapitalize="characters" spellCheck={false} />{err && <p className="alerta" role="alert">{err}</p>}<button className="btn" disabled={!cod.trim() || c}>{c ? t("Verificando...", "Verificando...") : t("Activar", "Ativar")}</button></form>}
  </div>;
}
