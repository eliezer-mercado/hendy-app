import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Coins, Plus, Search } from "lucide-react";
import { useHendy, EN_ARTIFACT } from "../ctx.js";
import { Barra, Hoja, IconoCat, Numero, Segmentos, Texto, Vacio } from "../componentes.jsx";
import { CATEGORIAS, INGRESOS, cat } from "../data/categorias.js";
import Cierre from "./Cierre.jsx";
import { cierre, esAparte, limitesSugeridos, resumenMes, vivos } from "../lib/calculos.js";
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
    <small className="nota">{!k ? t("No tenemos la cotización de esa moneda. Escribila vos.", "Não temos a cotação dessa moeda. Digite você.") : t(`Referencia del ${fechaCorta((e.tasas || TASAS_REF).fecha || TASAS_REF.fecha)}. Si te cobraron otra, cambiala.`, `Referência de ${fechaCorta((e.tasas || TASAS_REF).fecha || TASAS_REF.fecha)}. Se cobraram outra, mude.`)}</small></div>;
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
    <Hoja titulo={editar ? t("Editar movimiento", "Editar movimento") : f.tipo === "g" ? t("Anotar gasto", "Anotar gasto") : t("Anotar ingreso", "Anotar renda")} onCerrar={onCerrar}>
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
        <p className="nota">{t("Para gastar te quedan ", "Para gastar ficam ")}<b>{plata(pres, e.moneda)}</b>. {t("Repartiste ", "Você distribuiu ")}<b>{plata(total, e.moneda)}</b>{total > pres + 1 ? t(", más de lo que hay.", ", mais do que há.") : "."}</p>
        <button type="button" className="btn sec" disabled={!ing} onClick={() => setL(limitesSugeridos(pres, MONEDAS[e.moneda].paso))}>{t("Proponeme un reparto", "Sugira uma divisão")}</button>
        <div className="limites">{CATEGORIAS.map((c) => <div key={c.id}><IconoCat id={c.id} /><Numero id={"lim-" + c.id} moneda valor={l[c.id] || 0} onCambio={(n) => setL((v) => ({ ...v, [c.id]: n }))} etiqueta={c[e.lang]} /></div>)}</div>
        <button className="btn">{t("Guardar presupuesto", "Salvar orçamento")}</button>
      </form>
    </Hoja>
  );
}

export default function Gastos() {
  const { e, movs, t, hoy, abrirMov } = useHendy();
  const [mes, setMes] = useState(mesDe(hoy)), [q, setQ] = useState(""), [filtro, setFiltro] = useState(""), [lim, setLim] = useState(false), [cie, setCie] = useState(false);
  const $ = (n) => plata(n, e.moneda);
  const r = resumenMes(e, movs, hoy, mes), antes = resumenMes(e, movs, hoy, sumarMeses(mes, -1));
  const cats = CATEGORIAS.map((c) => ({ ...c, x: r.porCat[c.id] || 0, l: e.limites[c.id] || 0 })).filter((c) => c.x || c.l).sort((a, b) => b.x - a.x);
  const maxCat = Math.max(...cats.map((c) => c.x), 1);
  const nor = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const lista = vivos(movs).filter((m) => mesDe(m.fecha) === mes && (!filtro || m.cat === filtro) && (!q || nor(m.nota + " " + cat(m.cat)[e.lang]).includes(nor(q)))).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.ts - a.ts);
  const dias = [...new Set(lista.map((m) => m.fecha))];
  const seis = [-5, -4, -3, -2, -1, 0].map((n) => { const m = sumarMeses(mes, n); return { m, x: resumenMes(e, movs, hoy, m).gastado }; });
  const max6 = Math.max(...seis.map((s) => s.x), 1);
  return (
    <div className="ancho cuerpo">
      <header className="cab"><h1>{t("Gastos", "Gastos")}</h1><button className="btn chico" onClick={() => abrirMov()}><Plus size={18} />{t("Anotar", "Anotar")}</button></header>
      <div className="mesnav"><button className="redondo" onClick={() => setMes(sumarMeses(mes, -1))} aria-label={t("Mes anterior", "Mês anterior")}><ChevronLeft size={20} /></button><b>{nombreMes(mes, e.lang)} {mes.slice(0, 4)}</b><button className="redondo" disabled={mes >= mesDe(hoy)} onClick={() => setMes(sumarMeses(mes, 1))} aria-label={t("Mes siguiente", "Próximo mês")}><ChevronRight size={20} /></button></div>
      <div className="tres"><div><span>{t("Salió", "Saiu")}</span><strong>{$(r.gastado)}</strong></div><div><span>{t("Entró", "Entrou")}</span><strong>{$(r.entro)}</strong></div><div><span>{t("Mes anterior", "Mês anterior")}</span><strong>{$(antes.gastado)}</strong></div></div>
      {mes < mesDe(hoy) && cierre(e, movs, mes, hoy).vale && <button className="btn sec" onClick={() => setCie(true)}>{t("Ver el cierre de ", "Ver o fechamento de ")}{nombreMes(mes, e.lang)}</button>}
      {r.ingreso > 0 && <div className="cuenta"><div><span>{t("Ingreso del mes", "Renda do mês")}</span><b>{$(r.fijoMes)}</b></div>{r.aparte > 0 && <div><span>{t("Entró aparte", "Entrou à parte")}</span><b>+{$(r.aparte)}</b></div>}<div><span>{t("Para tu ahorro", "Para poupar")} ({e.ahorroPct}%)</span><b>−{$(r.apartar)}</b></div><div><span>{t("Gastaste", "Você gastou")}</span><b>−{$(r.gastado)}</b></div><div className="total"><span>{r.queda >= 0 ? t("Te queda", "Resta") : t("Te pasaste", "Você passou")}</span><b>{$(Math.abs(r.queda))}</b></div></div>}
      {!r.gastos.length && !r.entro ? <Vacio titulo={t("Este mes está en blanco", "Este mês está em branco")} texto={t("Anotá el primero. Con 5 gastos Hendy ya puede proyectar tu mes.", "Anote o primeiro. Com 5 gastos a Hendy já consegue projetar seu mês.")}><button className="btn" onClick={() => abrirMov()}>{t("Anotar un gasto", "Anotar um gasto")}</button></Vacio> : <div className="dos">
        <section>
          <div className="entre"><h2>{t("En qué se va", "Para onde vai")}</h2><button className="enlace" onClick={() => setLim(true)}>{t("Editar límites", "Editar limites")}</button></div>
          {cats.map((c) => { const p = c.l ? (c.x / c.l) * 100 : (c.x / maxCat) * 100; return <button key={c.id} className={"catfila" + (filtro === c.id ? " on" : "")} aria-pressed={filtro === c.id} onClick={() => setFiltro(filtro === c.id ? "" : c.id)}><IconoCat id={c.id} /><span><span className="entre"><b>{c[e.lang]}</b><strong>{$(c.x)}</strong></span><Barra pct={p} tono={c.l && c.x > c.l ? "mal" : c.l ? "" : "gris"} /><small>{c.l ? (c.x > c.l ? t("Te pasaste ", "Passou ") + $(c.x - c.l) : t("Quedan ", "Restam ") + $(c.l - c.x) + t(" de ", " de ") + $(c.l)) : t("Sin límite", "Sem limite")}</small></span></button>; })}
          <h2 className="mt">{t("Últimos seis meses", "Últimos seis meses")}</h2>
          <div className="seis">{seis.map((s) => <div key={s.m}><span className="col"><i className={s.m === mes ? "on" : ""} style={{ height: (s.x / max6) * 100 + "%" }} /></span><small>{nombreMes(s.m, e.lang).slice(0, 3)}</small></div>)}</div>
        </section>
        <section>
          <h2>{filtro ? cat(filtro)[e.lang] : t("Movimientos", "Movimentos")}</h2>
          <label className="buscar" htmlFor="buscar"><Search size={18} /><input id="buscar" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder={t("Buscar por nota o categoría", "Buscar por nota ou categoria")} /></label>
          {filtro && <button className="enlace" onClick={() => setFiltro("")}>{t("Ver todos", "Ver todos")}</button>}
          {!dias.length && <p className="nota">{t("No hay movimientos con ese filtro.", "Não há movimentos com esse filtro.")}</p>}
          {dias.map((d) => <div key={d}><h3 className="dia"><span>{diaRelativo(d, e.lang, hoy)}</span><span>{$(lista.filter((m) => m.fecha === d && m.tipo === "g").reduce((s, m) => s + m.monto, 0))}</span></h3>{lista.filter((m) => m.fecha === d).map((m) => <button key={m.id} className="fila" onClick={() => abrirMov(m)}><IconoCat id={m.cat} /><span><b>{m.nota || cat(m.cat)[e.lang]}</b>{(m.nota || m.orig) && <small>{[m.nota && cat(m.cat)[e.lang], m.orig && plata(m.orig.n, m.orig.mon)].filter(Boolean).join(", ")}</small>}</span><strong className={m.tipo === "i" ? "entra" : ""}>{m.tipo === "i" ? "+" : ""}{$(m.monto)}</strong></button>)}</div>)}
        </section>
      </div>}
      {cie && <Cierre mes={mes} onCerrar={() => setCie(false)} />}
      {lim && <HojaLimites onCerrar={() => setLim(false)} />}
    </div>
  );
}
