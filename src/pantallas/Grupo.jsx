// Pilotos con organizaciones, del lado de la persona: aceptar el código, saber qué ve la organización y poder salir.
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Eye, EyeOff } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja } from "../componentes.jsx";
import { rpc } from "../lib/nube.js";
import { AVISO, MINIMO } from "../lib/grupos.js";

const fecha = (s) => s.split("-").reverse().join("/");

// El mismo texto antes de aceptar y después, en Perfil. Si cambia, subir AVISO en lib/grupos.js.
export function QueVe({ nombre }) {
  const { t } = useHendy();
  const si = [t("Cuántas personas se registraron", "Quantas pessoas se cadastraram"), t("Cuántas hicieron el diagnóstico, sin las respuestas", "Quantas fizeram o diagnóstico, sem as respostas"), t("Cuántas usan la app cada semana, y cuántas siguen a los 30 y 60 días", "Quantas usam o app a cada semana, e quantas continuam depois de 30 e 60 dias"), t("Qué secciones se usan más, como Gastos o Academia", "Quais seções são mais usadas, como Gastos ou Academia")];
  const no = [t("Tu nombre ni tu correo", "Seu nome nem seu e-mail"), t("Tus ingresos, gastos, ahorros o deudas", "Sua renda, seus gastos, sua poupança nem suas dívidas"), t("Tus respuestas del diagnóstico", "Suas respostas do diagnóstico"), t("Lo que hablás con el Coach", "O que você conversa com o Coach"), t("Si vos, en particular, usás la app o no", "Se você, em particular, usa o app ou não")];
  return <div className="queve">
    <section className="medida"><h3><Eye size={20} />{t(`Lo que ve ${nombre}`, `O que ${nombre} vê`)}</h3><p>{t("Un informe por mes, solo con totales del grupo:", "Um relatório por mês, só com totais do grupo:")}</p><ul>{si.map((x) => <li key={x}>{x}</li>)}</ul><p>{t(`Si un número es menor a ${MINIMO}, no se muestra.`, `Se um número for menor que ${MINIMO}, ele não aparece.`)}</p></section>
    <section className="medida"><h3><EyeOff size={20} />{t("Lo que nunca ve", "O que nunca vê")}</h3><ul>{no.map((x) => <li key={x}>{x}</li>)}</ul></section>
    <p className="nota">{t("Para sacar esos totales, Tataí guarda en tu cuenta qué días abriste cada sección, durante los 60 días. Ese detalle no se entrega a nadie y se borra a los 8 meses.", "Para calcular esses totais, o Tataí guarda na sua conta em quais dias você abriu cada seção, durante os 60 dias. Esse detalhe não é entregue a ninguém e é apagado depois de 8 meses.")}</p>
    <p className="nota">{t("Podés salir del grupo cuando quieras desde Perfil. Se borra lo medido y tu Pro sigue hasta su fecha.", "Você pode sair do grupo quando quiser pelo Perfil. O que foi medido é apagado e seu Pro continua até a data dele.")}</p>
  </div>;
}

export function Invitacion({ codigo }) {
  const { e, t, ir, cuenta, setCuenta, abrirCuenta, avisar } = useHendy();
  const [g, setG] = useState(null), [err, setErr] = useState(""), [c, setC] = useState(false), [edad, setEdad] = useState(false), [vez, setVez] = useState(0);
  const correo = cuenta?.correo, errores = {
    invalido: t("Ese código no existe. Revisá que esté bien escrito.", "Esse código não existe. Confira se está certo."), cerrado: t("Este grupo ya no recibe personas nuevas. Hablá con tu organización.", "Este grupo não recebe mais pessoas. Fale com a sua organização."),
    lleno: t("Este grupo ya está completo. Hablá con tu organización.", "Este grupo já está completo. Fale com a sua organização."), ya_usaste: t("Esta cuenta ya usó un código de organización. Se puede usar uno solo por cuenta.", "Esta conta já usou um código de organização. Só é possível usar um por conta."),
  };
  const mal = (x) => setErr(["sesion_vencida", "sin_sesion"].includes(x.codigo) ? t("Tu sesión terminó. Volvé a entrar desde Perfil.", "Sua sessão terminou. Entre de novo pelo Perfil.") : x.codigo === "sin_conexion" ? t("Sin conexión. Probá de nuevo.", "Sem conexão. Tente de novo.") : t("No se pudo abrir. Probá en un rato: tu código sigue sirviendo.", "Não foi possível abrir. Tente daqui a pouco: seu código continua valendo."));
  useEffect(() => { if (!correo) return; let vivo = true; setErr(""); rpc("ver_grupo", { p_codigo: codigo }).then((d) => { if (vivo) d.error ? setErr(errores[d.error]) : setG(d); }).catch((x) => vivo && mal(x)); return () => { vivo = false; }; }, [correo, codigo, vez]); // eslint-disable-line
  const aceptar = async () => { if (c) return; setC(true); setErr(""); try { const d = await rpc("unirse_grupo", { p_codigo: codigo, p_aviso: AVISO, p_diagnostico: !!e.respuestas }); if (d.error) setErr(errores[d.error]); else { setCuenta(d); avisar(t("Listo, ya tenés Tataí Pro por 60 días", "Pronto, você já tem Tataí Pro por 60 dias")); ir("inicio"); } } catch (x) { mal(x); } setC(false); };
  return <div className="ancho lectura"><button className="enlace" onClick={() => ir("inicio")}><ArrowLeft size={18} />{t("Ahora no", "Agora não")}</button>
    <h1>{g ? t(`${g.nombre} te invita a Tataí Pro`, `${g.nombre} convida você para o Tataí Pro`) : t("Tu organización te invita a Tataí Pro", "Sua organização convida você para o Tataí Pro")}</h1>
    <p className="gancho">{t("60 días gratis. No se cobra nada, ni ahora ni al terminar.", "60 dias grátis. Nada é cobrado, nem agora nem no final.")}</p>
    {!cuenta ? <><p>{t("Primero entrá con tu correo. Ahí mismo volvés acá y te mostramos qué ve tu organización y qué no, antes de que aceptes.", "Primeiro entre com seu e-mail. Você volta para cá e mostramos o que sua organização vê e o que não vê, antes de aceitar.")}</p><button className="btn" onClick={abrirCuenta}>{t("Entrar con mi correo", "Entrar com meu e-mail")}</button></>
      : g ? <><QueVe nombre={g.nombre} />
        <label className="tildar"><input type="checkbox" checked={edad} onChange={(ev) => setEdad(ev.target.checked)} /><span>{t("Tengo 18 años o más. Tataí es para mayores de edad.", "Tenho 18 anos ou mais. O Tataí é para maiores de idade.")}</span></label>
        {err && <p className="alerta" role="alert">{err}</p>}<button className="btn" disabled={c || !edad} onClick={aceptar}>{c ? t("Activando...", "Ativando...") : t("Acepto y activo Pro", "Aceito e ativo o Pro")}</button> <button className="btn sec" onClick={() => ir("inicio")}>{t("No, gracias", "Não, obrigado")}</button></>
      : err ? <><p className="alerta" role="alert">{err}</p><button className="btn sec" onClick={() => setVez(vez + 1)}>{t("Probar de nuevo", "Tentar de novo")}</button></> : <p>{t("Buscando tu grupo...", "Procurando seu grupo...")}</p>}
  </div>;
}

export function MiGrupo({ onCerrar }) {
  const { t, cuenta, setCuenta, avisar } = useHendy();
  const [seguro, setSeguro] = useState(false), [c, setC] = useState(false), [err, setErr] = useState(""), g = cuenta.grupo;
  const salir = async () => { setC(true); setErr(""); try { setCuenta(await rpc("salir_grupo")); avisar(t("Saliste del grupo", "Você saiu do grupo")); onCerrar(); } catch { setErr(t("No se pudo. Probá en un rato.", "Não foi possível. Tente daqui a pouco.")); setC(false); } };
  return <Hoja titulo={g.nombre} onCerrar={onCerrar}><p>{g.activo ? t(`Tu piloto va hasta el ${fecha(g.hasta)}. Ese día se deja de medir.`, `Seu piloto vai até ${fecha(g.hasta)}. Nesse dia paramos de medir.`) : t(`Tu piloto terminó el ${fecha(g.hasta)}. Ya no se mide nada.`, `Seu piloto terminou em ${fecha(g.hasta)}. Nada mais é medido.`)}</p>
    <QueVe nombre={g.nombre} />{err && <p className="alerta" role="alert">{err}</p>}
    {seguro ? <><p>{t("Se borra lo que se midió de vos y dejás de contar en los totales. Tu Pro sigue hasta su fecha. No vas a poder usar otro código de organización con esta cuenta.", "Apagamos o que foi medido de você e você sai dos totais. Seu Pro continua até a data dele. Não vai dar para usar outro código de organização com esta conta.")}</p><button className="btn peligro" disabled={c} onClick={salir}>{t("Sí, salir del grupo", "Sim, sair do grupo")}</button> <button className="btn sec" onClick={() => setSeguro(false)}>{t("Cancelar", "Cancelar")}</button></>
      : <button className="btn sec peligro" onClick={() => setSeguro(true)}>{t("Salir del grupo", "Sair do grupo")}</button>}
  </Hoja>;
}
