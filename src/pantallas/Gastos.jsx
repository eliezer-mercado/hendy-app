import { useEffect, useMemo, useRef, useState } from "react";
import Brasa, { TONOS, TONO_RESTO } from "../Brasa.jsx";
import Robot from "../Robot.jsx";
import { Clock, ChevronLeft, ChevronRight, Coins, Plus, Search } from "lucide-react";
import { useHendy, EN_ARTIFACT } from "../ctx.js";
import { Barra, Hoja, IconoCat, Numero, Segmentos, Texto, Vacio } from "../componentes.jsx";
import { CATEGORIAS, INGRESOS, cat } from "../data/categorias.js";
import Cierre from "./Cierre.jsx";
import { cierre, esAparte, fuentes, porEntrar, reparto, limitesSugeridos, resumenMes, vivos } from "../lib/calculos.js";
import { MONEDAS, TASAS_REF, cambio, plata, redondear } from "../lib/dinero.js";
import { diaRelativo, fechaCorta, mesDe, nombreMes, sumarMeses } from "../lib/fecha.js";

const CORTO = { PYG: "G", USD: "US$", BRL: "R$", ARS: "AR$", UYU: "UY$" };
// Pagaste en otra moneda: se convierte a la tuya con la cotización que veas, y queda anotado lo que pagaste de verdad.
function OtraMoneda({ base, x, setX }) {
  const { e, t } = useHendy();
  const T = cambio(e.tasas, x.mon, base), k = x.tasa || T, alReves = k > 0 && k < 1;
  return <div className="otra"><Segmentos etiqueta={t("Moneda en que pagaste", "Moeda em que pagou")} valor={x.mon} onCambio={(mon) => setX({ ...x, mon, tasa: 0 })} opciones={Object.keys(CORTO).filter((m) => m !== base).map((m) => [m, CORTO[m]])} />
    <div className="par"><Numero key={x.mon} id="mov-orig" moneda={x.mon} autoFocus valor={x.n} onCambio={(n) => setX({ ...x, n })} etiqueta={t("Pagaste", "Você pagou")} />
      <Numero key={x.mon + (e.tasas?.fecha || "") + alReves} id="mov-tasa" dec={2} valor={!k ? 0 : alReves ? redondear(1 / k, "USD") : redondear(k, "USD")} onCambio={(n) => setX({ ...x, tasa: n ? (alReves ? 1 / n : n) : 0 })} etiqueta={alReves ? `1 ${CORTO[base]} = ? ${CORTO[x.mon]}` : `1 ${CORTO[x.mon]} = ? ${CORTO[base]}`} /></div>
    <small className="nota">{!k ? t("No tenemos la cotización de esa moneda. Escribila vos.", "Não temos a cotação dessa moeda. Digite a sua.") : t(`Referencia del ${fechaCorta((e.tasas || TASAS_REF).fecha || TASAS_REF.fecha)}. Si te cobraron otra, cambiala.`, `Referência de ${fechaCorta((e.tasas || TASAS_REF).fecha || TASAS_REF.fecha)}. Se cobraram outra, troque aqui.`)}</small></div>;
}

export function HojaMov({ mov, onCerrar }) {
  const { e, t, hoy, guardarMov, borrarMov, traerTasas } = useHendy();
  const [f, setF] = useState(() => ({ tipo: "g", monto: 0, cat: "comida", fecha: hoy, nota: "", ...mov }));
  const editar = !!mov?.id;
  const [x, setX] = useState(() => (mov?.orig ? { mon: mov.orig.mon, n: mov.orig.n, tasa: mov.orig.t || mov.monto / mov.orig.n } : null));
  const monto = x ? redondear(x.n * (x.tasa || cambio(e.tasas, x.mon, e.moneda)), e.moneda) : f.monto;
  useEffect(() => { if (x && !mov?.orig && !EN_ARTIFACT && e.tasas?.fecha !== hoy) traerTasas().catch(() => {}); }, [!x]);
  const lista = f.tipo === "g" ? CATEGORIAS : INGRESOS;
  const pon = (x) => setF((v) => ({ ...v, ...x }));
  return (
    <Hoja titulo={editar ? t("Editar movimiento", "Editar movimento") : f.tipo === "g" ? t("Anotar gasto", "Registrar gasto") : t("Anotar ingreso", "Registrar renda")} onCerrar={onCerrar}>
      <form onSubmit={(ev) => { ev.preventDefault(); if (monto > 0 && f.fecha) { guardarMov({ ...f, monto, orig: x ? { mon: x.mon, n: x.n, t: x.tasa || cambio(e.tasas, x.mon, e.moneda) } : undefined }); onCerrar(); } }}>
        <Segmentos etiqueta={t("Tipo", "Tipo")} valor={f.tipo} onCambio={(v) => pon({ tipo: v, cat: v === "g" ? "comida" : "sueldo", aparte: undefined })} opciones={[["g", t("Gasté", "Gastei")], ["i", t("Me entró", "Recebi")]]} />
        {x ? <><p className="convertido" role="status">{t("Son", "São")} <strong>{plata(monto, e.moneda)}</strong></p><OtraMoneda base={e.moneda} x={x} setX={setX} /></> : <Numero grande id="mov-monto" moneda autoFocus valor={f.monto} onCambio={(monto) => pon({ monto })} etiqueta={t("Monto", "Valor")} />}
        <button type="button" className="enlace moneda-otra" onClick={() => setX(x ? null : { mon: e.moneda === "PYG" ? "BRL" : "PYG", n: 0, tasa: 0 })}><Coins size={18} />{x ? t("Cargar en ", "Usar ") + CORTO[e.moneda] : t("Pagué en otra moneda", "Paguei em outra moeda")}</button>
        <div className="cats" role="group" aria-label={t("Categoría", "Categoria")}>{lista.map((c) => <button type="button" key={c.id} aria-pressed={f.cat === c.id} onClick={() => pon({ cat: c.id, aparte: undefined })}><IconoCat id={c.id} />{c[e.lang]}</button>)}</div>
        {f.tipo === "i" && e.ingreso > 0 && <><span className="et">{t("¿Ya estaba en tus ", "Já estava nos seus ")}{plata(e.ingreso, e.moneda)}{t(" del mes?", " do mês?")}</span><Segmentos etiqueta={t("Cómo contarlo", "Como contar")} valor={esAparte(f)} onCambio={(aparte) => pon({ aparte })} opciones={[[true, t("No, es aparte", "Não, é à parte")], [false, t("Sí, ya estaba", "Sim, já estava")]]} /></>}
        <div className="par">
          <Texto id="mov-nota" etiqueta={t("Nota (opcional)", "Nota (opcional)")} valor={f.nota} onCambio={(nota) => pon({ nota })} maxLength={60} placeholder={t("Ej.: súper", "Ex.: mercado")} />
          <Texto id="mov-fecha" type="date" etiqueta={t("Fecha", "Data")} valor={f.fecha} max={hoy} onCambio={(fecha) => pon({ fecha })} />
        </div>
        <button className="btn" disabled={!monto || !f.fecha}>{editar ? t("Guardar cambios", "Salvar mudanças") : t("Guardar", "Salvar")}</button>
        {editar && <button type="button" className="btn sec peligro" onClick={() => { borrarMov(f.id); onCerrar(); }}>{t("Borrar movimiento", "Apagar movimento")}</button>}
      </form>
    </Hoja>
  );
}

function HojaLimites({ onCerrar }) {
  const { e, set, t } = useHendy();
  const [ing, setIng] = useState(e.ingreso), [pct, setPct] = useState(e.ahorroPct), [l, setL] = useState(e.limites);
  const pres = ing * (1 - pct / 100), total = CATEGORIAS.reduce((s, c) => s + (l[c.id] || 0), 0);
  return (
    <Hoja titulo={t("Tu presupuesto", "Seu orçamento")} onCerrar={onCerrar}>
      <form onSubmit={(ev) => { ev.preventDefault(); set({ ingreso: ing, ahorroPct: Math.min(80, pct), limites: l }); onCerrar(); }}>
        <div className="par"><Numero id="lim-ing" moneda valor={ing} onCambio={setIng} etiqueta={t("Ingreso del mes", "Renda do mês")} /><Numero id="lim-pct" valor={pct} onCambio={setPct} sufijo="%" etiqueta={t("Quiero ahorrar", "Quero poupar")} /></div>
        <p className="nota">{t("Para gastar te quedan ", "Para gastar ficam ")}<b>{plata(pres, e.moneda)}</b>. {t("Repartiste ", "Você distribuiu ")}<b>{plata(total, e.moneda)}</b>{total > pres + 1 ? t(", más de lo que hay.", ", mais do que tem.") : "."}</p>
        <button type="button" className="btn sec" disabled={!ing} onClick={() => setL(limitesSugeridos(pres, MONEDAS[e.moneda].paso))}>{t("Proponeme un reparto", "Sugira uma divisão")}</button>
        <div className="limites">{CATEGORIAS.map((c) => <div key={c.id}><IconoCat id={c.id} /><Numero id={"lim-" + c.id} moneda valor={l[c.id] || 0} onCambio={(n) => setL((v) => ({ ...v, [c.id]: n }))} etiqueta={c[e.lang]} /></div>)}</div>
        <button className="btn">{t("Guardar presupuesto", "Salvar orçamento")}</button>
      </form>
    </Hoja>
  );
}

const PLATA = { PYG: ["guaraníes", "guaranis"], BRL: ["reales", "reais"], USD: ["dólares", "dólares"], ARS: ["pesos", "pesos"], UYU: ["pesos", "pesos"] };

// Lo que Tataí lee en el gráfico: una sola cosa, la más importante. Devuelve [ánimo, frase].
function lectura({ g, r, partes, por, porAntes, antes, nom, $, t, e, mesAntes, falta, esActual }) {
  const p = partes.find((x) => x.id !== "resto"), unid = t(...(PLATA[e.moneda] || PLATA.PYG));
  if (!g) {
    if (falta) return ["calma", esActual ? t("Esto es lo que ya te entró. Lo que esperás cobrar lo cuento aparte.", "Isto é o que já entrou. O que você espera receber eu conto à parte.") : t("Esto es lo que anotaste ese mes.", "Isto é o que você anotou nesse mês.")];
    return partes.length === 1 ? ["calma", t(`Todo lo que entró vino de una sola fuente: ${nom(p.id)}.`, `Tudo o que entrou veio de uma só fonte: ${nom(p.id)}.`)] : ["feliz", t(`Tenés más de una entrada. La más grande es ${nom(p.id)}, con el ${p.pct}%.`, `Você tem mais de uma entrada. A maior é ${nom(p.id)}, com ${p.pct}%.`)];
  }
  if (r.ingreso > 0 && r.gastado > r.ingreso) return ["uy", t(`Gastaste ${$(r.gastado - r.ingreso)} más que tu ingreso del mes. Lo que más pesó: ${nom(p.id)}.`, `Você gastou ${$(r.gastado - r.ingreso)} a mais que a sua renda do mês. O que mais pesou: ${nom(p.id)}.`)];
  if (r.gastos.length < 3) return ["calma", t("Todavía hay pocos gastos anotados. Con algunos más te digo en qué se te va.", "Ainda há poucos gastos anotados. Com mais alguns eu digo para onde vai.")];
  const diez = Math.round(p.f * 10), base = diez >= 10 ? t(`Casi todo se fue en ${nom(p.id)}.`, `Quase tudo foi em ${nom(p.id)}.`) : diez <= 1 ? t(`Lo que más pesa es ${nom(p.id)}, con el ${p.pct}%.`, `O que mais pesa é ${nom(p.id)}, com ${p.pct}%.`) : t(`${nom(p.id)} se llevó ${diez} de cada 10 ${unid}.`, `${nom(p.id)} levou ${diez} de cada 10 ${unid}.`);
  const ya = antes.gastos.length >= 3 ? Math.round(((porAntes[p.id] || 0) / antes.gastado) * 100) : null;
  return ["calma", base + (ya === null || Math.abs(ya - p.pct) < 5 ? "" : t(` En ${mesAntes} fue el ${ya}%.`, ` Em ${mesAntes} foi ${ya}%.`))];
}

export default function Gastos() {
  const { e, movs, t, hoy, abrirMov, ir } = useHendy();
  const [mes, setMes] = useState(mesDe(hoy)), [q, setQ] = useState(""), [filtro, setFiltro] = useState(""), [lim, setLim] = useState(false), [cie, setCie] = useState(false), [vista, setVista] = useState("g");
  const refMov = useRef(null), refCat = useRef(null), g = vista === "g";
  const $ = (n) => plata(n, e.moneda);
  const r = resumenMes(e, movs, hoy, mes), antes = resumenMes(e, movs, hoy, sumarMeses(mes, -1));
  const cats = CATEGORIAS.map((c) => ({ ...c, x: r.porCat[c.id] || 0, l: e.limites[c.id] || 0 })).filter((c) => c.x || c.l).sort((a, b) => b.x - a.x);
  const maxCat = Math.max(...cats.map((c) => c.x), 1);
  const nor = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const lista = vivos(movs).filter((m) => m.tipo === vista && mesDe(m.fecha) === mes && (!filtro || m.cat === filtro) && (!q || nor(m.nota + " " + cat(m.cat)[e.lang]).includes(nor(q)))).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.ts - a.ts);
  const dias = [...new Set(lista.map((m) => m.fecha))];
  const por = g ? r.porCat : fuentes(movs, mes);
  const nom = (id) => (id === "resto" ? t("El resto", "O resto") : cat(id)[e.lang]);
  const falta = porEntrar(r);
  const { total, partes } = useMemo(() => { const x = reparto(por); x.partes.forEach((p, i) => (p.color = p.id === "resto" || i > 3 ? TONO_RESTO : TONOS[i])); return x; }, [JSON.stringify(por)]);
  const mesAntes = nombreMes(sumarMeses(mes, -1), e.lang), [animo, frase] = total ? lectura({ g, r, partes, por, porAntes: antes.porCat, antes, nom, $, t, e, mesAntes, falta, esActual: r.esActual }) : [];
  const usado = r.ingreso > 0 ? Math.round((r.gastado / r.ingreso) * 100) : 0;
  const bajar = (ref) => setTimeout(() => ref.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }), 60);
  const tocar = (p) => { if (p.id === "resto") { setFiltro(""); return bajar(refCat); } setFiltro(filtro === p.id ? "" : p.id); if (filtro !== p.id) bajar(refMov); };
  const seis = [-5, -4, -3, -2, -1, 0].map((n) => { const m = sumarMeses(mes, n); return { m, x: resumenMes(e, movs, hoy, m).gastado }; });
  const max6 = Math.max(...seis.map((s) => s.x), 1);
  return (
    <div className="ancho cuerpo">
      <header className="cab"><h1>{t("Gastos", "Gastos")}</h1><button className="btn chico" onClick={() => abrirMov(g ? undefined : { tipo: "i", cat: "sueldo" })}><Plus size={18} />{t("Anotar", "Registrar")}</button></header>
      <div className="mesnav"><button className="redondo" onClick={() => setMes(sumarMeses(mes, -1))} aria-label={t("Mes anterior", "Mês anterior")}><ChevronLeft size={20} /></button><b>{nombreMes(mes, e.lang)} {mes.slice(0, 4)}</b><button className="redondo" disabled={mes >= mesDe(hoy)} onClick={() => setMes(sumarMeses(mes, 1))} aria-label={t("Mes siguiente", "Próximo mês")}><ChevronRight size={20} /></button></div>
      <Segmentos etiqueta={t("Qué querés ver", "O que quer ver")} valor={vista} onCambio={(v) => { setVista(v); setFiltro(""); }} opciones={[["g", t("Gastos", "Gastos")], ["i", t("Ingresos", "Renda")]]} />
      {total > 0 && <section className="panel mapa">
        <div className="mapa-dib"><p>{g ? t("Gastado en ", "Gasto em ") : t("Te entró en ", "Entrou em ")}{nombreMes(mes, e.lang)}</p><strong className="mapa-n">{$(total)}</strong>
          {(g ? antes.gastado : antes.entro) > 0 && <small>{t("En ", "Em ")}{mesAntes}: {$(g ? antes.gastado : antes.entro)}</small>}
          <Brasa key={vista + mes} partes={partes} activa={filtro} etiqueta={partes.map((p) => `${nom(p.id)} ${p.pct}%`).join(", ")} /></div>
        <div className="mapa-lee">
          <div className="leyenda">{partes.map((p) => <button key={p.id} aria-pressed={p.id === "resto" ? undefined : filtro === p.id} onClick={() => tocar(p)}><i style={{ background: p.color }} /><span><b>{nom(p.id)}</b><small>{$(p.x)}</small></span><strong>{p.pct || "<1"}%</strong><ChevronRight size={18} /></button>)}</div>
          {!g && falta > 0 ? <div className="usado"><Barra pct={(r.entro / r.ingreso) * 100} /><small>{r.esActual ? t(`De los ${$(r.ingreso)} que esperás este mes, ya te entraron ${$(r.entro)}.`, `Dos ${$(r.ingreso)} que você espera neste mês, já entraram ${$(r.entro)}.`) : t(`Anotaste ${$(r.entro)} de los ${$(r.ingreso)} del mes.`, `Você anotou ${$(r.entro)} dos ${$(r.ingreso)} do mês.`)}</small></div> : r.ingreso > 0 && <div className="usado"><Barra pct={Math.min(100, usado)} tono={usado > 100 ? "mal" : ""} /><small>{usado > 100 ? t(`Gastaste el ${usado}% de tu ingreso del mes. Te pasaste.`, `Você gastou ${usado}% da sua renda do mês. Passou do limite.`) : falta && r.esActual ? t(`Gastaste el ${usado}% de los ${$(r.ingreso)} que esperás este mes.`, `Você gastou ${usado}% dos ${$(r.ingreso)} que você espera neste mês.`) : t(`Gastaste el ${usado}% de los ${$(r.ingreso)} del mes.`, `Você gastou ${usado}% dos ${$(r.ingreso)} do mês.`)}</small></div>}
          <div className="quien dice"><Robot animo={animo} size={64} /><p>{frase}</p></div>
        </div>
      </section>}
      {mes < mesDe(hoy) && cierre(e, movs, mes, hoy).vale && <button className="btn sec" onClick={() => setCie(true)}>{t("Ver el cierre de ", "Ver o fechamento de ")}{nombreMes(mes, e.lang)}</button>}
      {!g && falta > 0 && <button className="panel porentrar" onClick={() => (r.esActual && (e.cobros || []).some((c) => c.clase === "sueldo" && c.saldo > 0) ? ir("plan", "medeben") : abrirMov({ tipo: "i", cat: "sueldo", monto: falta, aparte: false }))}><span className="icat"><Clock size={20} /></span><span><small>{r.esActual ? t("Todavía no te entró", "Ainda não entrou") : t("Sin anotar", "Sem anotar")}</small><b>{$(falta)}</b><small>{r.esActual ? t("Tocá acá cuando lo cobres", "Toque aqui quando receber") : t("Tocá si te entró y no lo anotaste", "Toque se entrou e você não anotou")}</small></span><ChevronRight size={20} /></button>}
      {r.ingreso > 0 && <div className="cuenta"><div><span>{t("Ingreso del mes", "Renda do mês")}</span><b>{$(r.fijoMes)}</b></div>{r.aparte > 0 && <div><span>{t("Entró aparte", "Entrou à parte")}</span><b>+{$(r.aparte)}</b></div>}<div><span>{t("Para tu ahorro", "Para poupar")} ({e.ahorroPct}%)</span><b>−{$(r.apartar)}</b></div><div><span>{t("Gastaste", "Você gastou")}</span><b>−{$(r.gastado)}</b></div><div className="total"><span>{r.queda >= 0 ? t("Te queda", "Resta") : t("Te pasaste", "Você passou")}</span><b>{$(Math.abs(r.queda))}</b></div></div>}
      {!g ? !total && <Vacio titulo={r.adelantado > 0 ? t("Este mes vivís con tu último sueldo", "Neste mês você vive com seu último salário") : t("Todavía no anotaste ingresos", "Você ainda não anotou renda")} texto={r.adelantado > 0 ? t(`Los ${$(r.adelantado)} que cobraste a fin de ${mesAntes} cuentan para este mes.`, `Os ${$(r.adelantado)} que você recebeu no fim de ${mesAntes} contam para este mês.`) : t("Anotá tu sueldo, una venta o una changa y ves de dónde viene tu plata.", "Anote seu salário, uma venda ou um bico e veja de onde vem seu dinheiro.")}><button className="btn" onClick={() => abrirMov({ tipo: "i", cat: "sueldo" })}>{t("Anotar un ingreso", "Registrar uma renda")}</button></Vacio> : !r.gastos.length && <Vacio titulo={t("Este mes está en blanco", "Este mês está em branco")} texto={t("Anotá el primero. Con 5 gastos Tataí ya puede proyectar tu mes.", "Anote o primeiro. Com 5 gastos o Tataí já consegue projetar seu mês.")}><button className="btn" onClick={() => abrirMov()}>{t("Anotar un gasto", "Registrar um gasto")}</button></Vacio>}
      {(g ? r.gastos.length > 0 : r.entro > 0) && <div className="dos">
        {g && <section ref={refCat}>
          <div className="entre"><h2>{t("En qué se va", "Para onde vai")}</h2><button className="enlace" onClick={() => setLim(true)}>{t("Editar límites", "Editar limites")}</button></div>
          {cats.map((c) => { const p = c.l ? (c.x / c.l) * 100 : (c.x / maxCat) * 100; return <button key={c.id} className={"catfila" + (filtro === c.id ? " on" : "")} aria-pressed={filtro === c.id} onClick={() => setFiltro(filtro === c.id ? "" : c.id)}><IconoCat id={c.id} /><span><span className="entre"><b>{c[e.lang]}</b><strong>{$(c.x)}</strong></span><Barra pct={p} tono={c.l && c.x > c.l ? "mal" : c.l ? "" : "gris"} /><small>{c.l ? (c.x > c.l ? t("Te pasaste ", "Passou ") + $(c.x - c.l) : t("Quedan ", "Restam ") + $(c.l - c.x) + t(" de ", " de ") + $(c.l)) : t("Sin límite", "Sem limite")}</small></span></button>; })}
          <h2 className="mt">{t("Últimos seis meses", "Últimos seis meses")}</h2>
          <div className="seis">{seis.map((s) => <div key={s.m}><span className="col"><i className={s.m === mes ? "on" : ""} style={{ height: (s.x / max6) * 100 + "%" }} /></span><small>{nombreMes(s.m, e.lang).slice(0, 3)}</small></div>)}</div>
        </section>}
        <section ref={refMov}>
          <h2>{filtro ? cat(filtro)[e.lang] : t("Movimientos", "Movimentos")}</h2>
          <label className="buscar" htmlFor="buscar"><Search size={18} /><input id="buscar" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder={t("Buscar por nota o categoría", "Buscar por nota ou categoria")} /></label>
          {filtro && <button className="enlace" onClick={() => setFiltro("")}>{t("Ver todos", "Ver todos")}</button>}
          {!dias.length && <p className="nota">{t("No hay movimientos con ese filtro.", "Não há movimentos com esse filtro.")}</p>}
          {dias.map((d) => <div key={d}><h3 className="dia"><span>{diaRelativo(d, e.lang, hoy)}</span><span>{$(lista.filter((m) => m.fecha === d).reduce((s, m) => s + m.monto, 0))}</span></h3>{lista.filter((m) => m.fecha === d).map((m) => <button key={m.id} className="fila" onClick={() => abrirMov(m)}><IconoCat id={m.cat} /><span><b>{m.nota || cat(m.cat)[e.lang]}</b>{(m.nota || m.orig) && <small>{[m.nota && cat(m.cat)[e.lang], m.orig && plata(m.orig.n, m.orig.mon)].filter(Boolean).join(", ")}</small>}</span><strong className={m.tipo === "i" ? "entra" : ""}>{m.tipo === "i" ? "+" : ""}{$(m.monto)}</strong></button>)}</div>)}
        </section>
      </div>}
      {cie && <Cierre mes={mes} onCerrar={() => setCie(false)} />}
      {lim && <HojaLimites onCerrar={() => setLim(false)} />}
    </div>
  );
}
