import { useRef, useState } from "react";
import { Check, CloudUpload, Lock, Share2, UserPlus, UserRound } from "lucide-react";
import { llamaQuieta } from "../Fuego.jsx";
import { useHendy, EN_ARTIFACT, PRO } from "../ctx.js";
import { Hoja, Numero, Segmentos, Texto } from "../componentes.jsx";
import { MONEDAS } from "../lib/dinero.js";
import { racha, vivos, ahorradoEn } from "../lib/calculos.js";
import { cat } from "../data/categorias.js";
import { irAPerfil, nuevoPerfil, perfilActivo, perfiles, validarRespaldo } from "../lib/estado.js";
import { diagnostico } from "../data/diagnosticos.js";

async function bajar(nombre, data, tipo) {
  if (EN_ARTIFACT) { const d = await window.claude?.use?.("downloads"); if (!d) throw new Error("sin descargas"); return d.save({ filename: nombre, data }); }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: tipo })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const ics = (hora, txt) => ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Hendy//ES", "BEGIN:VEVENT", "UID:recordatorio-diario@hendy.lat", "DTSTAMP:20260101T000000Z", "DTSTART:20260101T" + hora.replace(":", "") + "00", "DURATION:PT5M", "RRULE:FREQ=DAILY", "SUMMARY:" + txt, "URL:https://hendy.lat", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + txt, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");

function CambiarMoneda({ onCerrar }) {
  const { e, t, cambiarMoneda } = useHendy();
  const [a, setA] = useState(e.moneda === "PYG" ? "BRL" : "PYG"), T = e.tasas || { USD: 5922, BRL: 1138 };
  const enG = { PYG: 1, USD: T.USD, BRL: T.BRL }, sug = enG[e.moneda] && enG[a] ? enG[e.moneda] / enG[a] : 0;
  const [f, setF] = useState(0); const factor = f || sug;
  return <Hoja titulo={t("Cambiar moneda", "Mudar moeda")} onCerrar={onCerrar}>
    <Segmentos etiqueta={t("Moneda", "Moeda")} valor={a} onCambio={(v) => { setA(v); setF(0); }} opciones={Object.keys(MONEDAS).filter((m) => m !== e.moneda).map((m) => [m, m])} />
    <Numero key={a} id="mon-f" dec={2} valor={factor >= 1 ? factor : factor ? 1 / factor : 0} onCambio={(n) => setF(n ? (sug && sug < 1 ? 1 / n : n) : 0)} etiqueta={sug && sug < 1 ? `1 ${a} = ? ${e.moneda}` : `1 ${e.moneda} = ? ${a}`} />
    <button className="btn" disabled={!factor} onClick={() => { cambiarMoneda(a, factor); onCerrar(); }}>{t("Convertir todos mis montos", "Converter todos os meus valores")}</button>
    <button className="btn sec" onClick={() => { cambiarMoneda(a, 1); onCerrar(); }}>{t("Solo cambiar el símbolo", "Só mudar o símbolo")}</button>
    <p className="nota">{t("Usá «solo el símbolo» si tus montos ya estaban en esa moneda.", "Use «só o símbolo» se seus valores já estavam nessa moeda.")}</p></Hoja>;
}

export function Compartir() {
  const { t } = useHendy();
  const txt = t("Estoy usando Hendy para saber cuánto puedo gastar cada día. Es gratis y se usa desde el celular: https://hendy.lat", "Estou usando a Hendy para saber quanto posso gastar por dia. É grátis e funciona no celular: https://hendy.lat");
  return <section className="panel compartir"><h2>{t("¿Conocés a alguien que está hendy?", "Conhece alguém no aperto?")}</h2><p>{t("Pasale el enlace. Empieza con su propio perfil y no ve nada tuyo.", "Mande o link. A pessoa começa com o próprio perfil e não vê nada seu.")}</p><a className="btn" target="_blank" rel="noreferrer" href={"https://wa.me/?text=" + encodeURIComponent(txt)}><Share2 size={18} />{t("Compartir por WhatsApp", "Compartilhar no WhatsApp")}</a></section>;
}

function Personas() {
  const { t } = useHendy();
  return <><h3 className="mt">{t("Personas en este teléfono", "Pessoas neste celular")}</h3><p className="nota">{t("Cada una con sus datos. No tiene contraseña: quien use este teléfono puede abrir cualquiera.", "Cada uma com seus dados. Não tem senha: quem usar este celular pode abrir qualquer um.")}</p>
    {perfiles().map((p) => <button key={p.id} className="fila" disabled={p.activo} onClick={() => irAPerfil(p.id)}><span className="icat"><UserRound size={20} /></span><span><b>{p.nombre}</b><small>{p.activo ? t("Estás acá", "Você está aqui") : t("Entrar", "Entrar")}</small></span>{p.activo && <Check size={20} />}</button>)}
    <button className="btn sec" onClick={nuevoPerfil}><UserPlus size={18} />{t("Agregar otra persona", "Adicionar outra pessoa")}</button></>;
}

export default function Perfil() {
  const { e, movs, t, set, hoy, pro, demo, cuenta, sync, abrirCuenta, salirDemo, ir, avisar, reemplazar, borrarTodo, rehacer } = useHendy();
  const [hora, setHora] = useState("20:00"), [mon, setMon] = useState(false), [seguro, setSeguro] = useState(false);
  const [quieta, setQuieta] = useState(llamaQuieta);
  const file = useRef(null);
  const n = racha(e.dias, hoy), d = e.respuestas && diagnostico(e.respuestas, e.lang);
  const intento = async (f) => { try { await f(); } catch { avisar(t("No se pudo guardar el archivo.", "Não foi possível salvar o arquivo.")); } };
  const csv = () => "\ufeff" + [[t("fecha", "data"), t("tipo", "tipo"), t("categoria", "categoria"), t("monto", "valor"), t("moneda", "moeda"), t("nota", "nota")], ...vivos(movs).sort((a, b) => a.fecha.localeCompare(b.fecha)).map((m) => [m.fecha, m.tipo === "g" ? t("gasto", "gasto") : t("ingreso", "renda"), cat(m.cat)[e.lang], String(m.monto).replace(".", ","), e.moneda, m.nota])].map((f) => f.map((x) => '"' + String(x).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"').join(";")).join("\r\n");
  const logros = [
    [t("Primer gasto anotado", "Primeiro gasto anotado"), vivos(movs).some((m) => m.tipo === "g")], [t("Primera lección", "Primeira lição"), e.lecciones.length > 0], [t("3 días seguidos", "3 dias seguidos"), n >= 3], [t("7 días seguidos", "7 dias seguidos"), n >= 7],
    [t("Primera meta con ahorro", "Primeira meta com poupança"), e.metas.some((m) => ahorradoEn(m) > 0)], [t("Una meta cumplida", "Uma meta cumprida"), e.metas.some((m) => ahorradoEn(m) >= m.objetivo)], [t("11 lecciones", "11 lições"), e.lecciones.length >= 11], [t("Academia completa", "Academia completa"), e.lecciones.length >= 21],
  ];
  return <div className="ancho cuerpo"><header className="cab"><h1>{e.nombre || t("Tu perfil", "Seu perfil")}</h1></header>
    <div className="tres"><div><span>{t("Racha", "Sequência")}</span><strong>{n} {n === 1 ? t("día", "dia") : t("días", "dias")}</strong></div><div><span>XP</span><strong>{e.xp}</strong></div><div><span>{t("Plan", "Plano")}</span><strong>{pro ? "Pro" : t("Gratis", "Grátis")}</strong></div></div>
    {!EN_ARTIFACT && !demo && <section className="panel cuenta-perfil"><h2>{t("Tu cuenta", "Sua conta")}</h2>
      <button className="fila" onClick={abrirCuenta}><span className="icat"><CloudUpload size={20} /></span><span><b>{cuenta ? cuenta.correo : t("Guardar mis datos en una cuenta", "Guardar meus dados em uma conta")}</b><small>{!cuenta ? t("Opcional. Para usar Hendy en otro teléfono y no perder nada.", "Opcional. Para usar a Hendy em outro celular e não perder nada.") : sync === "ok" ? t("Datos al día", "Dados em dia") : sync === "va" ? t("Guardando...", "Salvando...") : t("Pendiente de guardar. Se reintenta solo.", "Pendente de salvar. Tentamos de novo sozinhos.")}</small></span></button>
      {cuenta?.dueno && <button className="btn" onClick={() => ir("codigos")}>Códigos Pro y cobros</button>}</section>}
    <div className="dos">
      <section>
        {d && <><h2>{t("Tu diagnóstico", "Seu diagnóstico")}</h2><p><b>{d.titulo}</b></p><p>{d.primer_paso}</p><button className="enlace" onClick={rehacer}>{t("Responder de nuevo (no borra nada)", "Responder de novo (não apaga nada)")}</button></>}
        <h2 className="mt">{t("Logros", "Conquistas")}</h2><ul className="logros">{logros.map(([x, ok]) => <li key={x} className={ok ? "ok" : ""}>{ok ? <Check size={18} /> : <Lock size={16} />}{x}</li>)}</ul>
        <button className="btn sec" onClick={() => ir("pro")}>{pro && !demo ? t("Tu plan Pro", "Seu plano Pro") : t("Conocer Hendy Pro", "Conhecer Hendy Pro")}</button>
      </section>
      <section>
        <h2>{t("Ajustes", "Ajustes")}</h2>
        <Texto id="perfil-nombre" etiqueta={t("Nombre", "Nome")} valor={e.nombre} maxLength={40} onCambio={(nombre) => set({ nombre })} />
        <span className="et">{t("Idioma", "Idioma")}</span><Segmentos etiqueta={t("Idioma", "Idioma")} valor={e.lang} onCambio={(lang) => set({ lang })} opciones={[["es", "Español"], ["pt", "Português"]]} />
        <span className="et">{t("Llama", "Chama")}</span><Segmentos etiqueta={t("Llama", "Chama")} valor={quieta} onCambio={(q) => { setQuieta(q); try { localStorage.setItem("hendy_llama", q ? "no" : ""); } catch { /* sin acceso */ } }} opciones={[[false, t("En movimiento", "Em movimento")], [true, t("Quieta", "Parada")]]} />
        <button className="fila" onClick={() => setMon(true)}><span><b>{t("Moneda", "Moeda")}: {MONEDAS[e.moneda].nombre}</b><small>{t("Cambiar o convertir", "Mudar ou converter")}</small></span><strong>{MONEDAS[e.moneda].simbolo}</strong></button>
        {!EN_ARTIFACT && !demo && <Personas />}
        <h3 className="mt">{t("Recordatorio diario", "Lembrete diário")}</h3><p className="nota">{t("Se agrega a tu calendario y suena aunque Hendy esté cerrada.", "Entra no seu calendário e toca mesmo com a Hendy fechada.")}</p>
        <div className="par"><Texto id="perfil-hora" type="time" etiqueta={t("Hora", "Hora")} valor={hora} onCambio={setHora} /><button className="btn sec abajo" disabled={!hora} onClick={() => intento(() => bajar("hendy-recordatorio.ics", ics(hora, t("Anotá tus gastos en Hendy", "Anote seus gastos na Hendy")), "text/calendar"))}>{t("Agregar", "Adicionar")}</button></div>
        <h3 className="mt">{t("Tus datos", "Seus dados")}</h3><p className="nota">{EN_ARTIFACT ? t("Se guardan en tu espacio privado de esta app.", "Ficam no seu espaço privado deste app.") : cuenta ? t("Están en este teléfono y en tu cuenta. Si los borrás acá, se borran también en tu cuenta.", "Estão neste celular e na sua conta. Se apagar aqui, apagam também na sua conta.") : t("Se guardan solo en este teléfono. Si lo cambiás o borrás el navegador, se pierden: hacé un respaldo.", "Ficam só neste celular. Se trocar de aparelho ou limpar o navegador, perdem-se: faça um backup.")}</p>
        <button className="btn sec" onClick={() => intento(() => bajar("hendy-gastos-" + hoy + ".csv", csv(), "text/csv"))}>{t("Descargar para Excel", "Baixar para Excel")}</button>
        {demo ? <button className="btn" onClick={salirDemo}>{t("Empezar con mis datos", "Começar com meus dados")}</button> : <>
          <button className="btn sec" onClick={() => intento(() => bajar("hendy-respaldo-" + hoy + ".json", JSON.stringify({ app: "hendy", e: { ...e, chat: [], proHasta: 0 }, movs }), "application/json"))}>{t("Hacer respaldo", "Fazer backup")}</button>
          <button className="btn sec" onClick={() => file.current.click()}>{t("Restaurar respaldo", "Restaurar backup")}</button><input ref={file} type="file" id="restaurar-file" accept=".json,application/json" hidden onChange={async (ev) => { const x = ev.target.files[0]; ev.target.value = ""; if (!x) return; try { reemplazar(validarRespaldo(await x.text())); avisar(t("Respaldo restaurado", "Backup restaurado")); } catch { avisar(t("Ese archivo no es un respaldo de Hendy.", "Esse arquivo não é um backup da Hendy.")); } }} />
          <button className="btn sec peligro" onClick={() => setSeguro(true)}>{perfilActivo && !EN_ARTIFACT ? t("Quitar este perfil", "Remover este perfil") : t("Borrar todos mis datos", "Apagar todos os meus dados")}</button></>}
      </section>
    </div>
    <Compartir />
    <footer className="pie"><p>{t("Hendy es un proyecto independiente de Eliezer Mercado, empresa unipersonal, RUC 2403667-6. No vende productos financieros.", "Hendy é um projeto independente de Eliezer Mercado, empresa individual, RUC 2403667-6. Não vende produtos financeiros.")}</p><p>{t(`La versión gratis incluye todo el control de gastos, metas y deudas, ${PRO.leccionesGratis} lecciones más una por semana de uso, y ${PRO.coachGratis} preguntas al Coach por mes. Pro cuesta Gs. ${PRO.precio} por 30 días, sin renovación automática.`, `A versão grátis inclui todo o controle de gastos, metas e dívidas, ${PRO.leccionesGratis} lições mais uma por semana de uso, e ${PRO.coachGratis} perguntas ao Coach por mês. O Pro custa Gs. ${PRO.precio} por 30 dias, sem renovação automática.`)}</p><p>contacto@hendy.lat</p></footer>
    {mon && <CambiarMoneda onCerrar={() => setMon(false)} />}
    {seguro && <Hoja titulo={t("¿Borrar todo?", "Apagar tudo?")} onCerrar={() => setSeguro(false)}><p>{t("Se borran gastos, metas, deudas y avance. No se puede deshacer.", "Apaga gastos, metas, dívidas e progresso. Não dá para desfazer.")}</p><button className="btn peligro" onClick={borrarTodo}>{t("Sí, borrar todo", "Sim, apagar tudo")}</button><button className="btn sec" onClick={() => setSeguro(false)}>{t("Cancelar", "Cancelar")}</button></Hoja>}
  </div>;
}
