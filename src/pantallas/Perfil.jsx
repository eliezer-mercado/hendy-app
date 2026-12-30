import { useRef, useState } from "react";
import { Bell, BookOpen, Check, ChevronDown, ChevronRight, CloudUpload, Crown, Database, Flame, GraduationCap, KeyRound, Lock, PiggyBank, Receipt, Settings2, Share2, Trophy, UserPlus, UserRound, Users } from "lucide-react";
import Robot from "../Robot.jsx";
import { arco } from "../Brasa.jsx";
import { leerPin } from "../lib/pin.js";
import { llamaQuieta } from "../Fuego.jsx";
import { useHendy, EN_ARTIFACT, PRO } from "../ctx.js";
import { Barra, Hoja, Numero, Segmentos, Texto } from "../componentes.jsx";
import { MONEDAS, TASAS_REF } from "../lib/dinero.js";
import { deBase, racha, vivos, ahorradoEn } from "../lib/calculos.js";
import { cat } from "../data/categorias.js";
import { irAPerfil, nuevoPerfil, perfilActivo, perfiles, validarRespaldo } from "../lib/estado.js";
import { MiGrupo } from "./Grupo.jsx";
import { bajar, calendario, enlaceGoogle, esApple } from "../lib/archivos.js";
import { sumarDias } from "../lib/fecha.js";
import { AjustePin } from "./Bloqueo.jsx";
import { diagnostico } from "../data/diagnosticos.js";

function CambiarMoneda({ onCerrar }) {
  const { e, t, cambiarMoneda } = useHendy();
  const [a, setA] = useState(e.moneda === "PYG" ? "BRL" : "PYG"), T = e.tasas || TASAS_REF;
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
  const txt = t("Estoy usando *Tataí* 🔥, una app con un coach financiero con IA 🤖\n\nMe dice cuánto puedo gastar hoy y me ayuda a ordenar mis gastos, mis deudas y mis metas.\n\nProbala, es gratis y se usa desde el celular 👇\nhttps://hendy.lat", "Estou usando o *Tataí* 🔥, um app com um coach financeiro com IA 🤖\n\nEle me diz quanto posso gastar hoje e me ajuda a organizar meus gastos, minhas dívidas e minhas metas.\n\nExperimente, é grátis e funciona no celular 👇\nhttps://hendy.lat/pt");
  return <section className="panel compartir"><h2>{t("¿Conocés a alguien que está hendy?", "Conhece alguém que está no aperto?")}</h2><p>{t("Pasale el enlace. Empieza con su propio perfil y no ve nada tuyo.", "Mande o link. A pessoa começa com o próprio perfil e não vê nada seu.")}</p><a className="btn" target="_blank" rel="noreferrer" href={"https://wa.me/?text=" + encodeURIComponent(txt)}><Share2 size={18} />{t("Compartir por WhatsApp", "Compartilhar no WhatsApp")}</a></section>;
}

function Personas() {
  const { t } = useHendy();
  return <><p className="nota">{t("Cada una con sus datos y su propio PIN, si lo pone. Sin PIN, cualquiera puede abrir su perfil.", "Cada uma com seus dados e seu próprio PIN, se colocar. Sem PIN, qualquer um pode abrir o perfil.")}</p>
    {perfiles().map((p) => <button key={p.id} className="fila" disabled={p.activo} onClick={() => irAPerfil(p.id)}><span className="icat"><UserRound size={20} /></span><span><b>{p.nombre}</b><small>{p.activo ? t("Estás acá", "Você está aqui") : t("Entrar", "Entrar")}</small></span>{p.activo && <Check size={20} />}</button>)}
    <button className="btn sec" onClick={nuevoPerfil}><UserPlus size={18} />{t("Agregar otra persona", "Adicionar outra pessoa")}</button></>;
}

// Tataí en el centro y un tramo de fuego por cada logro conseguido.
function Aro({ hechos, total, etiqueta }) {
  return <div className="aro"><svg viewBox="0 0 100 100" role="img" aria-label={etiqueta}><circle cx="50" cy="50" r="41" />{Array.from({ length: total }, (_, i) => <path key={i} className={i < hechos ? "si" : ""} style={{ animationDelay: i * 0.07 + "s" }} d={arco(i / total + 0.012, (i + 1) / total - 0.012, 46)} pathLength="1" />)}</svg><Robot animo={hechos ? "feliz" : "calma"} size={112} /></div>;
}
function Ajuste({ Icono, titulo, sub, children }) {
  return <details><summary className="fila"><span className="icat"><Icono size={20} /></span><span><b>{titulo}</b><small>{sub}</small></span><ChevronDown size={20} className="flecha" /></summary><div className="aj-c">{children}</div></details>;
}

// En iPhone el archivo se abre solo en Calendario; en Android solo se descarga, así que ahí va directo a Google Calendar.
function Recordatorio({ hoy, intento }) {
  const { t, avisar } = useHendy();
  const [hora, setHora] = useState("20:00"), apple = esApple(), ahora = new Date().toTimeString().slice(0, 5);
  const ev = { id: "recordatorio-diario", titulo: t("Anotá tus gastos en Tataí", "Anote seus gastos no Tataí"), dia: hora <= ahora ? sumarDias(hoy, 1) : hoy, hora, regla: "FREQ=DAILY" };
  const archivo = () => intento(async () => { await bajar("tatai-recordatorio.ics", calendario([ev]), "text/calendar"); avisar(t("Abrí el archivo descargado y tocá Guardar.", "Abra o arquivo baixado e toque em Salvar.")); });
  return <><p className="nota">{t("Queda en el calendario de tu teléfono y te avisa todos los días, aunque la app esté cerrada.", "Fica no calendário do seu celular e avisa todos os dias, mesmo com o app fechado.")}</p>
    <Texto id="perfil-hora" type="time" etiqueta={t("Hora", "Hora")} valor={hora} onCambio={setHora} />
    {hora && (apple ? <button className="btn" onClick={archivo}>{t("Agregar al calendario", "Adicionar ao calendário")}</button> : <><a className="btn" target="_blank" rel="noreferrer" href={enlaceGoogle(ev)}>{t("Agregar a Google Calendar", "Adicionar ao Google Agenda")}</a><p className="nota mt">{t("Se abre con todo escrito. Revisá que diga «Todos los días» y tocá Guardar.", "Abre com tudo preenchido. Confira se está «Todos os dias» e toque em Salvar.")}</p><button className="enlace" onClick={archivo}>{t("Uso otro calendario", "Uso outro calendário")}</button></>)}</>;
}

export default function Perfil() {
  const { e, movs, t, set, hoy, pro, demo, cuenta, sync, abrirCuenta, salirDemo, ir, avisar, reemplazar, borrarTodo, rehacer } = useHendy();
  const [mon, setMon] = useState(false), [seguro, setSeguro] = useState(false);
  const [grupo, setGrupo] = useState(false), [quieta, setQuieta] = useState(llamaQuieta);
  const file = useRef(null);
  const n = racha(e.dias, hoy), d = e.respuestas && diagnostico(e.respuestas, e.lang);
  const intento = async (f) => { try { await f(); } catch { avisar(t("No se pudo guardar el archivo.", "Não foi possível salvar o arquivo.")); } };
  const csv = () => "\ufeff" + [[t("fecha", "data"), t("tipo", "tipo"), t("categoria", "categoria"), t("monto", "valor"), t("moneda", "moeda"), t("nota", "nota"), t("pagado en", "pago em")], ...vivos(movs).sort((a, b) => a.fecha.localeCompare(b.fecha)).map((m) => [m.fecha, m.tipo === "g" ? t("gasto", "gasto") : t("ingreso", "renda"), cat(m.cat)[e.lang], String(m.monto).replace(".", ","), e.moneda, m.nota, m.orig ? m.orig.mon + " " + String(m.orig.n).replace(".", ",") : ""])].map((f) => f.map((x) => '"' + String(x).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"').join(";")).join("\r\n");
  const mejor = Math.max(0, ...e.metas.map((m) => (m.objetivo > 0 ? Math.min(1, ahorradoEn(m) / m.objetivo) : 0))), L = deBase(e);
  // [ícono, nombre, cuánto lleva, cuánto hace falta]
  const logros = [
    [Receipt, t("Primer gasto anotado", "Primeiro gasto anotado"), vivos(movs).some((m) => m.tipo === "g") ? 1 : 0, 1], [BookOpen, t("Primera lección", "Primeira lição"), Math.min(1, e.lecciones.length), 1],
    [Flame, t("3 días seguidos", "3 dias seguidos"), n, 3], [Flame, t("7 días seguidos", "7 dias seguidos"), n, 7],
    [PiggyBank, t("Primera meta con ahorro", "Primeira meta com poupança"), mejor > 0 ? 1 : 0, 1], [Trophy, t("Una meta cumplida", "Uma meta alcançada"), Math.floor(mejor * 100), 100],
    [BookOpen, t("11 lecciones", "11 lições"), L, 11], [GraduationCap, t("Academia completa", "Academia completa"), L, 21],
  ];
  const ok = (l) => l[2] >= l[3], hechos = logros.filter(ok).length, sigue = logros.filter((l) => !ok(l)).sort((a, b) => b[2] / b[3] - a[2] / a[3])[0];
  const lleva = (l) => (l[3] === 100 ? l[2] + "%" : l[3] === 1 ? "" : `${l[2]} ${t("de", "de")} ${l[3]}`);
  const nPersonas = perfiles().length;
  return <div className="ancho cuerpo">
    {grupo && cuenta?.grupo && <MiGrupo onCerrar={() => setGrupo(false)} />}
    <section className="panel ficha">
      <Aro hechos={hechos} total={logros.length} etiqueta={t(`${hechos} de ${logros.length} logros`, `${hechos} de ${logros.length} conquistas`)} />
      <div className="ficha-d"><h1>{e.nombre || t("Tu perfil", "Seu perfil")}</h1><button className={"sello" + (pro ? " pro" : "")} onClick={() => ir("pro")}>{pro && <Crown size={16} />}{pro ? "Tataí Pro" : t("Plan gratis", "Plano grátis")}</button>
        <div className="datos"><div><strong>{n}</strong><span>{n === 1 ? t("día seguido", "dia seguido") : t("días seguidos", "dias seguidos")}</span></div><div><strong>{e.xp}</strong><span>XP</span></div><div><strong>{L}<small>/21</small></strong><span>{t("lecciones", "lições")}</span></div></div>
        {sigue ? <div className="sigue"><p><span>{t("Tu próximo logro", "Sua próxima conquista")}</span><b>{sigue[1]}</b></p>{lleva(sigue) && <strong>{lleva(sigue)}</strong>}<Barra pct={(sigue[2] / sigue[3]) * 100} /></div> : <p className="sigue">{t("Conseguiste todos los logros. ¡Qué crack!", "Você conseguiu todas as conquistas. Mandou bem!")}</p>}</div>
    </section>
    <div className="dos">
      <section className="pila">
        <section><h2>{t("Logros", "Conquistas")} <small className="cuantos">{hechos}/{logros.length}</small></h2><ul className="medallas">{logros.map((l) => { const I = l[0]; return <li key={l[1]} className={ok(l) ? "ok" : ""}><i><I size={24} />{!ok(l) && <Lock size={13} className="candado" />}</i><span>{l[1]}</span><small>{ok(l) ? t("Conseguido", "Conseguido") : lleva(l) || t("Pendiente", "Pendente")}</small></li>; })}</ul></section>
        {d && <section className="panel diag"><small>{t("Tu diagnóstico", "Seu diagnóstico")}</small><h2>{d.titulo}</h2><p>{d.primer_paso}</p><button className="enlace" onClick={rehacer}>{t("Responder de nuevo (no borra nada)", "Responder de novo (não apaga nada)")}</button></section>}
      </section>
      <section className="pila">
        <section className="panel lista"><h2>{t("Tu cuenta", "Sua conta")}</h2>
          {!EN_ARTIFACT && !demo && <button className="fila" onClick={abrirCuenta}><span className="icat"><CloudUpload size={20} /></span><span><b>{cuenta ? cuenta.correo : t("Guardar mis datos en una cuenta", "Salvar meus dados em uma conta")}</b><small>{!cuenta ? t("Opcional. Para usar Tataí en otro teléfono y no perder nada.", "Opcional. Para usar o Tataí em outro celular e não perder nada.") : sync === "ok" ? t("Datos al día", "Dados em dia") : sync === "va" ? t("Guardando...", "Salvando...") : t("Pendiente de guardar. Se reintenta solo.", "Falta salvar. O app tenta de novo sozinho.")}</small></span><ChevronRight size={20} className="flecha" /></button>}
          <button className="fila" onClick={() => ir("pro")}><span className="icat"><Crown size={20} /></span><span><b>{pro && !demo ? t("Tu plan Pro", "Seu plano Pro") : t("Conocer Tataí Pro", "Conhecer Tataí Pro")}</b><small>{pro && !demo ? t("Qué incluye y hasta cuándo", "O que inclui e até quando") : t("Todas las lecciones y más Coach", "Todas as lições e mais Coach")}</small></span><ChevronRight size={20} className="flecha" /></button>
          {!demo && cuenta?.grupo && <button className="fila" onClick={() => setGrupo(true)}><span className="icat"><Users size={20} /></span><span><b>{cuenta.grupo.nombre}</b><small>{t("Tu grupo: qué ve y qué no", "Seu grupo: o que vê e o que não vê")}</small></span><ChevronRight size={20} className="flecha" /></button>}
          {!demo && cuenta?.dueno && <button className="fila" onClick={() => ir("grupos")}><span className="icat"><Users size={20} /></span><span><b>Grupos e informes</b><small>Solo lo ves vos</small></span><ChevronRight size={20} className="flecha" /></button>}
          {!demo && cuenta?.dueno && <button className="fila" onClick={() => ir("codigos")}><span className="icat"><KeyRound size={20} /></span><span><b>Códigos Pro y cobros</b><small>Solo lo ves vos</small></span><ChevronRight size={20} className="flecha" /></button>}</section>
        <section className="panel lista"><h2>{t("Ajustes", "Ajustes")}</h2>
          <Ajuste Icono={Settings2} titulo={t("Nombre, idioma y moneda", "Nome, idioma e moeda")} sub={`${e.lang === "pt" ? "Português" : "Español"} · ${MONEDAS[e.moneda].nombre}`}>
        <Texto id="perfil-nombre" etiqueta={t("Nombre", "Nome")} valor={e.nombre} maxLength={40} onCambio={(nombre) => set({ nombre })} />
        <span className="et">{t("Idioma", "Idioma")}</span><Segmentos etiqueta={t("Idioma", "Idioma")} valor={e.lang} onCambio={(lang) => set({ lang })} opciones={[["es", "Español"], ["pt", "Português"]]} />
        <span className="et">{t("Llama", "Chama")}</span><Segmentos etiqueta={t("Llama", "Chama")} valor={quieta} onCambio={(q) => { setQuieta(q); try { localStorage.setItem("hendy_llama", q ? "no" : ""); } catch { /* sin acceso */ } }} opciones={[[false, t("En movimiento", "Em movimento")], [true, t("Quieta", "Parada")]]} />
        <button className="fila" onClick={() => setMon(true)}><span><b>{t("Moneda", "Moeda")}: {MONEDAS[e.moneda].nombre}</b><small>{t("Cambiar o convertir", "Mudar ou converter")}</small></span><strong>{MONEDAS[e.moneda].simbolo}</strong></button></Ajuste>
          {!EN_ARTIFACT && !demo && <><Ajuste Icono={Lock} titulo={t("Bloqueo con PIN", "Bloqueio com PIN")} sub={leerPin() ? t("Activado", "Ativado") : t("Sin PIN", "Sem PIN")}><AjustePin /></Ajuste>
          <Ajuste Icono={Users} titulo={t("Personas en este teléfono", "Pessoas neste celular")} sub={nPersonas > 1 ? t(`${nPersonas} perfiles`, `${nPersonas} perfis`) : t("Solo vos", "Só você")}><Personas /></Ajuste></>}
          <Ajuste Icono={Bell} titulo={t("Recordatorio diario", "Lembrete diário")} sub={t("Para no olvidarte de anotar", "Para não esquecer de anotar")}><Recordatorio hoy={hoy} intento={intento} /></Ajuste>
          <Ajuste Icono={Database} titulo={t("Tus datos", "Seus dados")} sub={t("Excel, respaldo y borrado", "Excel, backup e exclusão")}><p className="nota">{EN_ARTIFACT ? t("Se guardan en tu espacio privado de esta app.", "Ficam no seu espaço privado deste app.") : cuenta ? t("Están en este teléfono y en tu cuenta. Si los borrás acá, se borran también en tu cuenta.", "Estão neste celular e na sua conta. Se apagar aqui, também some da sua conta.") : t("Se guardan solo en este teléfono. Si lo cambiás o borrás el navegador, se pierden: hacé un respaldo.", "Ficam só neste celular. Se trocar de aparelho ou limpar o navegador, você perde tudo: faça um backup.")}</p>
        <button className="btn sec" onClick={() => intento(() => bajar("tatai-gastos-" + hoy + ".csv", csv(), "text/csv"))}>{t("Descargar para Excel", "Baixar para Excel")}</button>
        {demo ? <button className="btn" onClick={salirDemo}>{t("Empezar con mis datos", "Começar com meus dados")}</button> : <>
          <button className="btn sec" onClick={() => intento(() => bajar("tatai-respaldo-" + hoy + ".json", JSON.stringify({ app: "hendy", e: { ...e, chat: [], proHasta: 0 }, movs }), "application/json"))}>{t("Hacer respaldo", "Fazer backup")}</button>
          <button className="btn sec" onClick={() => file.current.click()}>{t("Restaurar respaldo", "Restaurar backup")}</button><input ref={file} type="file" id="restaurar-file" accept=".json,application/json" hidden onChange={async (ev) => { const x = ev.target.files[0]; ev.target.value = ""; if (!x) return; try { reemplazar(validarRespaldo(await x.text())); avisar(t("Respaldo restaurado", "Backup restaurado")); } catch { avisar(t("Ese archivo no es un respaldo de Tataí.", "Esse arquivo não é um backup do Tataí.")); } }} />
          <button className="btn sec peligro" onClick={() => setSeguro(true)}>{perfilActivo && !EN_ARTIFACT ? t("Quitar este perfil", "Remover este perfil") : t("Borrar todos mis datos", "Apagar todos os meus dados")}</button></>}</Ajuste>
        </section>
      </section>
    </div>
    <Compartir />
    <footer className="pie"><p>{t("Tataí es un proyecto independiente de Eliezer Mercado, empresa unipersonal, RUC 2403667-6. No vende productos financieros.", "Tataí é um projeto independente de Eliezer Mercado, empresa individual, RUC 2403667-6. Não vende produtos financeiros.")}</p><p>{t(`La versión gratis incluye todo el control de gastos, metas y deudas, ${PRO.leccionesGratis} lecciones más una por semana de uso, y ${PRO.coachGratis} preguntas al Coach por mes. Pro cuesta Gs. ${PRO.precio} por 30 días o Gs. ${PRO.anual} por un año, sin renovación automática.`, `A versão grátis inclui todo o controle de gastos, metas e dívidas, ${PRO.leccionesGratis} lições mais uma por semana de uso, e ${PRO.coachGratis} perguntas ao Coach por mês. O Pro custa Gs. ${PRO.precio} por 30 dias ou Gs. ${PRO.anual} por um ano, sem renovação automática.`)}</p><p>contacto@hendy.lat</p></footer>
    {mon && <CambiarMoneda onCerrar={() => setMon(false)} />}
    {seguro && <Hoja titulo={t("¿Borrar todo?", "Apagar tudo?")} onCerrar={() => setSeguro(false)}><p>{t("Se borran gastos, metas, deudas y avance. No se puede deshacer.", "Apaga gastos, metas, dívidas e progresso. Não dá para desfazer.")}</p><button className="btn peligro" onClick={borrarTodo}>{t("Sí, borrar todo", "Sim, apagar tudo")}</button><button className="btn sec" onClick={() => setSeguro(false)}>{t("Cancelar", "Cancelar")}</button></Hoja>}
  </div>;
}
