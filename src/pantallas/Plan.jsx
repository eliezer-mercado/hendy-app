import { useState } from "react";
import { Plus, Pencil, Check } from "lucide-react";
import { useHendy, EN_ARTIFACT } from "../ctx.js";
import { Hoja, Numero, Segmentos, Texto, Vacio } from "../componentes.jsx";
import { ahorro, avanceMeta, credito, empezo, pagarCuota, planDeudas, proximaCuota, resumenMes, ritmoMeta } from "../lib/calculos.js";
import { plata, porSemana, numero, MONEDAS, TASAS_REF as REF } from "../lib/dinero.js";
import { nombreMes, sumarMeses, mesDe, fechaCorta } from "../lib/fecha.js";
import { nuevoId } from "../lib/estado.js";
import Fijos from "./Fijos.jsx";
import Cobros from "./Cobros.jsx";
import Robot from "../Robot.jsx";
import Anillo from "../Anillo.jsx";
import { HojaAhorro } from "./Ahorro.jsx";

function HojaMeta({ meta, onCerrar }) {
  const { e, set, t, hoy, avisar } = useHendy();
  const [f, setF] = useState(() => ({ nombre: "", objetivo: 0, base: 0, fecha: "", aportes: [], ...meta }));
  const pon = (x) => setF((v) => ({ ...v, ...x }));
  return <Hoja titulo={meta?.id ? t("Editar meta", "Editar meta") : t("Nueva meta", "Nova meta")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!f.nombre.trim() || !f.objetivo) return; set((s) => ({ metas: f.id ? s.metas.map((m) => (m.id === f.id ? f : m)) : [...s.metas, { ...f, id: nuevoId() }] })); onCerrar(); }}>
      {!meta?.id && <div className="chips">{[["Fondo de emergencia", "Fundo de emergência"], ["Mi negocio", "Meu negócio"], ["Moto", "Moto"], ["Estudios", "Estudos"], ["Casa propia", "Casa própria"], ["Viaje", "Viagem"]].map(([a, b]) => <button type="button" key={a} onClick={() => pon({ nombre: t(a, b) })}>{t(a, b)}</button>)}</div>}
      <Texto id="meta-nombre" etiqueta={t("¿Para qué ahorrás?", "Para que você poupa?")} valor={f.nombre} onCambio={(nombre) => pon({ nombre })} maxLength={50} />
      <Numero id="meta-objetivo" moneda valor={f.objetivo} onCambio={(objetivo) => pon({ objetivo })} etiqueta={t("¿Cuánto necesitás?", "De quanto você precisa?")} />
      <div className="par"><Numero id="meta-base" moneda valor={f.base} onCambio={(base) => pon({ base })} etiqueta={t("Ya tenía guardado", "Já tinha guardado")} /><Texto id="meta-fecha" type="date" min={hoy} etiqueta={t("Fecha (opcional)", "Data (opcional)")} valor={f.fecha} onCambio={(fecha) => pon({ fecha })} /></div>
      {f.objetivo > 0 && f.fecha && <Ritmo meta={f} onFecha={(fecha) => pon({ fecha })} />}
      <button className="btn" disabled={!f.nombre.trim() || !f.objetivo}>{t("Guardar meta", "Salvar meta")}</button>
      {f.id && <button type="button" className="btn sec peligro" onClick={() => { const antes = e.metas; set({ metas: e.metas.filter((m) => m.id !== f.id) }); avisar(t("Meta borrada", "Meta apagada"), () => set({ metas: antes })); onCerrar(); }}>{t("Borrar meta", "Apagar meta")}</button>}
    </form></Hoja>;
}

function HojaAporte({ meta, onCerrar }) {
  const { set, t, hoy, avisar, actividad } = useHendy();
  const [n, setN] = useState(0), [modo, setModo] = useState("mas");
  const a = avanceMeta(meta, hoy);
  const de = modo === "menos" && n > a.tiene;
  return <Hoja titulo={meta.nombre} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!n || de) return; const m = modo === "mas" ? n : -n; set((s) => ({ metas: s.metas.map((x) => (x.id === meta.id ? { ...x, aportes: [...x.aportes, { f: hoy, m }] } : x)) })); if (m > 0) actividad("ahorro"); avisar(m > 0 && a.falta > 0 && m >= a.falta ? t("Llegaste a tu meta", "Você chegou à sua meta") : m > 0 ? t("Ahorro sumado", "Dinheiro guardado") : t("Retiro anotado", "Retirada anotada")); onCerrar(); }}>
      <Segmentos etiqueta={t("Movimiento", "Movimento")} valor={modo} onCambio={setModo} opciones={[["mas", t("Guardé", "Guardei")], ["menos", t("Retiré", "Retirei")]]} />
      <Numero grande id="aporte" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("Monto", "Valor")} ayuda={de ? t("Es más de lo que hay en la meta.", "É mais do que tem na meta.") : ""} />
      <button className="btn" disabled={!n || de}>{t("Guardar", "Salvar")}</button>
      {meta.aportes.length > 0 && <><h3 className="mt">{t("Historial", "Histórico")}</h3>{[...meta.aportes].reverse().slice(0, 8).map((x, i) => <div className="fila" key={i}><span><b>{fechaCorta(x.f)}</b></span><strong className={x.m > 0 ? "entra" : ""}>{x.m > 0 ? "+" : ""}<Plata n={x.m} /></strong></div>)}</>}
    </form></Hoja>;
}
function Plata({ n }) { const { e } = useHendy(); return plata(n, e.moneda); }

const cuando = (f, lang) => `${nombreMes(f, lang)} ${f.slice(0, 4)}`;
function Ritmo({ meta, onFecha }) {
  const { e, movs, t, hoy } = useHendy();
  const a = ritmoMeta(meta, e, movs, hoy), $ = (n) => <b><Plata n={n} /></b>;
  const sem = e.ritmo === "semana", cada = (n) => $(sem ? porSemana(n, e.moneda) : n), por = sem ? t(" por semana", " por semana") : t(" por mes", " por mês");
  if (a.falta === 0) return <div className="festejo"><Robot animo="feliz" size={64} /><p><b>{t("¡Meta cumplida! Te lo ganaste.", "Meta alcançada! Você mereceu.")}</b></p></div>;
  if (a.porMes && a.alcanza && !a.vencida) return <p>{a.esteMes ? <>{t("Te faltan ", "Faltam ")}{$(a.falta)}{t(" para llegar este mes.", " para chegar neste mês.")}</> : <>{t("Guardá ", "Guarde ")}{cada(a.porMes)}{por}{t(" y llegás en ", " e você chega em ")}{cuando(meta.fecha, e.lang)}.</>}</p>;
  return <>
    <p>{t("Te faltan ", "Faltam ")}{$(a.falta)}.{a.vencida ? t(" La fecha que elegiste ya pasó.", " A data que você escolheu já passou.") : meta.fecha ? t(" Con tu ingreso, ", " Com a sua renda, ") + cuando(meta.fecha, e.lang) + t(" queda muy cerca.", " está perto demais.") : ""}</p>
    {a.posible ? <p>{t("Guardando ", "Guardando ")}{cada(a.puede)}{por}{a.metas > 1 ? t(` (lo que apartás, repartido entre tus ${a.metas} metas)`, ` (o que você separa, dividido entre as suas ${a.metas} metas)`) : t(", que es lo que apartás hoy,", ", que é o que você separa hoje,")}{t(" llegás en ", " você chega em ")}<b>{cuando(a.posible, e.lang)}</b>.</p>
      : a.meses ? <p>{t("Con lo que apartás hoy tardarías más de 10 años. Empezá por un monto más chico y después lo subís.", "Com o que você separa hoje levaria mais de 10 anos. Comece com um valor menor e depois aumente.")}</p> : null}
    {a.posible && meta.fecha && onFecha && <button type="button" className="enlace" onClick={() => onFecha(a.posible)}>{t("Cambiar la fecha a ", "Mudar a data para ")}{cuando(a.posible, e.lang)}</button>}
  </>;
}

// La versión corta para la tarjeta: a qué fecha llegás y con cuánto. El detalle está al editar la meta.
function Llegada({ meta, onFecha }) {
  const { e, movs, t, hoy } = useHendy();
  const a = ritmoMeta(meta, e, movs, hoy), sem = e.ritmo === "semana", cada = (n) => plata(sem ? porSemana(n, e.moneda) : n, e.moneda) + (sem ? t(" por semana", " por semana") : t(" por mes", " por mês"));
  if (a.falta === 0) return <div className="festejo"><Robot animo="feliz" size={64} /><p><b>{t("¡Meta cumplida! Te lo ganaste.", "Meta alcançada! Você mereceu.")}</b></p></div>;
  const enFecha = a.porMes && a.alcanza && !a.vencida, llega = enFecha ? meta.fecha : a.posible;
  if (!llega) return <p className="nota">{a.meses ? t("Con lo que apartás hoy tardarías más de 10 años. Empezá por un monto más chico y después lo subís.", "Com o que você separa hoje levaria mais de 10 anos. Comece com um valor menor e depois aumente.") : t("Elegí cuánto apartar y te digo cuándo llegás.", "Escolha quanto separar e eu digo quando você chega.")}</p>;
  return <><dl className="llegada"><div><dt>{t("Llegás en", "Você chega em")}</dt><dd>{cuando(llega, e.lang)}</dd></div><div><dt>{t("Guardando", "Guardando")}</dt><dd>{a.esteMes && enFecha ? plata(a.falta, e.moneda) : cada(enFecha ? a.porMes : a.puede)}</dd></div></dl>
    {!enFecha && meta.fecha && <p className="nota ajuste">{t(`Tu fecha era ${cuando(meta.fecha, "es")} y no alcanza.`, `Sua data era ${cuando(meta.fecha, "pt")} e não dá tempo.`)} <button type="button" className="enlace" onClick={() => onFecha(a.posible)}>{t("Usar la nueva fecha", "Usar a nova data")}</button></p>}</>;
}

function Metas() {
  const { e, set, t, hoy, avisar } = useHendy();
  const [ed, setEd] = useState(null), [ap, setAp] = useState(null), [aho, setAho] = useState(false), sem = e.ritmo === "semana";
  return <>
    <section className="panel aparta"><div className="entre">{e.ingreso > 0 ? <div><small>{t(`Apartás el ${e.ahorroPct}% de lo que te entra`, `Você separa ${e.ahorroPct}% do que entra`)}</small><p className="grandote"><Plata n={sem ? porSemana((e.ingreso * e.ahorroPct) / 100, e.moneda) : (e.ingreso * e.ahorroPct) / 100} /></p></div> : <p>{t("Elegí cuánto apartar por mes.", "Escolha quanto separar por mês.")}</p>}<button className="enlace" onClick={() => setAho(true)}>{e.ingreso > 0 ? t("Cambiar", "Mudar") : t("Elegir", "Escolher")}</button></div>
    {e.ingreso > 0 && <div className="frecuencia"><Segmentos etiqueta={t("Ver el ahorro por mes o por semana", "Ver a poupança por mês ou por semana")} valor={e.ritmo} onCambio={(ritmo) => set({ ritmo })} opciones={[["mes", t("Por mes", "Por mês")], ["semana", t("Por semana", "Por semana")]]} /></div>}</section>
    {!e.metas.length && <Vacio titulo={t("Ponele nombre a tu ahorro", "Dê um nome à sua poupança")} texto={t("Un fondo de emergencia es buen comienzo: un mes de gastos básicos.", "Um fundo de emergência é um bom começo: um mês de gastos básicos.")} />}
    <div className="tarjetas">{e.metas.map((m) => { const a = avanceMeta(m, hoy); return <article key={m.id} className="panel meta">
      <div className="meta-cab"><Anillo pct={a.pct} size={104}><b>{a.pct}%</b></Anillo><div><h3>{m.nombre}</h3><p className="grandote"><Plata n={a.tiene} /></p><small>{t("de", "de")} <Plata n={m.objetivo} /></small></div><button className="redondo" onClick={() => setEd(m)} aria-label={t("Editar ", "Editar ") + m.nombre}><Pencil size={17} /></button></div>
      <Llegada meta={m} onFecha={(fecha) => { const antes = m.fecha; const pon = (x) => set((s) => ({ metas: s.metas.map((y) => (y.id === m.id ? { ...y, fecha: x } : y)) })); pon(fecha); avisar(t("Fecha cambiada", "Data alterada"), () => pon(antes)); }} />
      <button className="btn sec" onClick={() => setAp(m)}>{t("Sumar o retirar", "Guardar ou retirar")}</button>
    </article>; })}</div>
    <button className="btn" onClick={() => setEd({})}><Plus size={18} />{t("Nueva meta", "Nova meta")}</button>
    {ed && <HojaMeta meta={ed} onCerrar={() => setEd(null)} />}{ap && <HojaAporte meta={ap} onCerrar={() => setAp(null)} />}{aho && <HojaAhorro onCerrar={() => setAho(false)} />}
  </>;
}

function HojaDeuda({ deuda, onCerrar }) {
  const { e, set, t, hoy, avisar } = useHendy();
  const antes = deuda?.id ? proximaCuota(deuda, hoy) : "", [cuota, setCuota] = useState(antes);
  const armada = () => (cuota === antes ? f : { ...f, dia: cuota ? Number(cuota.slice(8, 10)) : 0, desde: cuota.slice(0, 7) });
  const [f, setF] = useState(() => ({ nombre: "", saldo: 0, tasa: 0, min: 0, dia: 0, ...deuda }));
  const pon = (x) => setF((v) => ({ ...v, ...x }));
  const corto = f.min > 0 && f.saldo > 0 && f.min <= (f.saldo * f.tasa) / 1200;
  return <Hoja titulo={deuda?.id ? t("Editar deuda", "Editar dívida") : t("Nueva deuda", "Nova dívida")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!f.nombre.trim() || !f.min) return; const x = armada(); set((s) => ({ deudas: f.id ? s.deudas.map((d) => (d.id === f.id ? x : d)) : [...s.deudas, { ...x, id: nuevoId() }] })); onCerrar(); }}>
      <Texto id="deuda-nombre" etiqueta={t("¿A quién o de qué?", "Para quem ou de quê?")} valor={f.nombre} onCambio={(nombre) => pon({ nombre })} maxLength={50} placeholder={t("Ej.: tarjeta", "Ex.: cartão")} />
      <Numero id="deuda-saldo" moneda valor={f.saldo} onCambio={(saldo) => pon({ saldo })} etiqueta={t("Cuánto debés hoy", "Quanto deve hoje")} />
      <div className="par"><Numero id="deuda-min" moneda valor={f.min} onCambio={(min) => pon({ min })} etiqueta={t("Cuota por mes", "Parcela por mês")} /><Numero id="deuda-tasa" dec={2} sufijo="%" valor={f.tasa} onCambio={(tasa) => pon({ tasa })} etiqueta={t("Tasa anual", "Taxa anual")} ayuda={t("Fiado sin interés: 0", "Fiado sem juros: 0")} /></div>
      <Texto id="deuda-cuota" type="date" valor={cuota} onCambio={setCuota} etiqueta={t("¿Cuándo vence la próxima cuota? (opcional)", "Quando vence a próxima parcela? (opcional)")} ayuda={cuota && cuota < hoy ? t("Esa fecha ya pasó: va a figurar como atrasada.", "Essa data já passou: vai aparecer como atrasada.") : t("Después se repite el mismo día cada mes. Si empieza más adelante, no se suma hasta ese mes.", "Depois se repete no mesmo dia todo mês. Se começar mais adiante, não entra na conta até esse mês.")} />
      {corto && <p className="alerta">{t("Esa cuota no cubre ni el interés: la deuda crece aunque pagues.", "Essa parcela não cobre nem os juros: a dívida cresce mesmo pagando.")}</p>}
      <button className="btn" disabled={!f.nombre.trim() || !f.min}>{t("Guardar deuda", "Salvar dívida")}</button>
      {f.id && <button type="button" className="btn sec peligro" onClick={() => { const antes = e.deudas; set({ deudas: e.deudas.filter((d) => d.id !== f.id) }); avisar(t("Deuda borrada", "Dívida apagada"), () => set({ deudas: antes })); onCerrar(); }}>{t("Borrar deuda", "Apagar dívida")}</button>}
    </form></Hoja>;
}

export function HojaPago({ deuda, onCerrar }) {
  const { e, t, hoy, pagarDeuda } = useHendy();
  const dec = MONEDAS[e.moneda].dec, tope = pagarCuota(deuda, 0, mesDe(hoy), dec).debe;
  const [n, setN] = useState(Math.min(deuda.min, tope)), [anotar, setAnotar] = useState(true);
  const x = pagarCuota(deuda, n, mesDe(hoy), dec);
  return <Hoja titulo={t("Pagué ", "Paguei ") + deuda.nombre} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!n) return; pagarDeuda(deuda, n, anotar); onCerrar(); }}>
      <Numero grande id="pago-monto" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("¿Cuánto pagaste?", "Quanto você pagou?")} ayuda={n > tope ? t("Es más de lo que debés. Se toma solo lo que falta.", "É mais do que você deve. Conta só o que falta.") : ""} />
      <div className="cuenta"><div><span>{t("Debías", "Você devia")}</span><b><Plata n={deuda.saldo} /></b></div>{x.interes > 0 && <div><span>{t("Interés del mes", "Juros do mês")}</span><b>+<Plata n={x.interes} /></b></div>}<div><span>{t("Pagaste", "Você pagou")}</span><b>−<Plata n={x.pago} /></b></div><div className="total"><span>{x.deuda.saldo ? t("Ahora debés", "Agora você deve") : t("Saldada", "Quitada")}</span><b><Plata n={x.deuda.saldo} /></b></div></div>
      <span className="et mt">{t("¿La sumo a tus gastos del mes?", "Somo aos seus gastos do mês?")}</span><Segmentos etiqueta={t("Anotar en gastos", "Anotar nos gastos")} valor={anotar} onCambio={setAnotar} opciones={[[true, t("Sí, anotala", "Sim, anote")], [false, t("Ya la anoté", "Já anotei")]]} />
      <button className="btn" disabled={!n}>{t("Descontar de la deuda", "Descontar da dívida")}</button>
    </form></Hoja>;
}

function Deudas() {
  const { e, set, t, hoy } = useHendy();
  const [ed, setEd] = useState(null), [pago, setPago] = useState(null), [orden, setOrden] = useState("avalancha");
  const total = e.deudas.reduce((s, d) => s + d.saldo, 0);
  const p = planDeudas(e.deudas, e.extraDeuda, orden, hoy), base = planDeudas(e.deudas, 0, orden, hoy);
  const cuando = (n) => { const m = sumarMeses(mesDe(hoy), n); return nombreMes(m, e.lang) + " " + m.slice(0, 4); };
  const ord = p && !p.nunca ? p.salida : [];
  return <>
    {!e.deudas.length ? <Vacio titulo={t("Cargá lo que debés", "Cadastre o que você deve")} texto={t("Tarjeta, cuotas, fiado, lo que sea. Tataí te dice en qué orden pagar y cuándo terminás.", "Cartão, parcelas, fiado, o que for. O Tataí diz em que ordem pagar e quando você termina.")} /> : !p ? <><section className="salida"><div><p>{t("Sin deudas pendientes", "Sem dívidas pendentes")}</p><strong>{t("Dejaste de estar hendy", "Você saiu do aperto")}</strong><p>{t("Lo que pagabas de cuotas ahora puede ir a tus metas.", "O que você pagava de parcelas agora pode ir para suas metas.")}</p></div></section>{e.deudas.map((d) => <button key={d.id} className="fila" onClick={() => setEd(d)}><span className="icat"><Check size={20} /></span><span><b>{d.nombre}</b><small>{t("Saldada", "Quitada")}</small></span></button>)}</> : <>
      <section className="salida">
        <div><p>{p.nunca ? t("Con estas cuotas", "Com essas parcelas") : t("Quedás libre en", "Você fica livre em")}</p><strong>{p.nunca ? t("no terminás nunca", "você nunca termina") : cuando(p.meses)}</strong><p>{p.nunca ? t("La cuota no alcanza a cubrir los intereses. Subí el pago extra o negociá la tasa.", "A parcela não cobre os juros. Aumente o pagamento extra ou negocie a taxa.") : <>{t("Debés ", "Você deve ")}<Plata n={total} />{t(" y vas a pagar ", " e vai pagar ")}<Plata n={p.intereses} />{t(" de intereses.", " de juros.")}</>}</p>
          {e.extraDeuda > 0 && !p.nunca && !base.nunca && base.meses > p.meses && <p className="gana">{t("Tu pago extra te ahorra ", "Seu pagamento extra economiza ")}<b>{base.meses - p.meses} {t("meses", "meses")}</b>{t(" y ", " e ")}<b><Plata n={base.intereses - p.intereses} /></b>.</p>}</div>
        <Numero id="extra-deuda" moneda valor={e.extraDeuda} onCambio={(extraDeuda) => set({ extraDeuda })} etiqueta={t("¿Cuánto más podés pagar por mes?", "Quanto a mais você pode pagar por mês?")} />
      </section>
      <Segmentos etiqueta={t("Orden de pago", "Ordem de pagamento")} valor={orden} onCambio={setOrden} opciones={[["avalancha", t("Primero la más cara", "Primeiro a mais cara")], ["bola", t("Primero la más chica", "Primeiro a menor")]]} />
      <p className="nota">{orden === "avalancha" ? t("Atacás la tasa más alta. Es la forma de pagar menos intereses.", "Ataca a taxa mais alta. É a forma de pagar menos juros.") : t("Cerrás rápido la más chica y ganás impulso, aunque puede costar algo más.", "Fecha rápido a menor e ganha impulso, embora possa custar um pouco mais.")}</p>
      {[...e.deudas].sort((a, b) => ord.findIndex((x) => x.id === a.id) - ord.findIndex((x) => x.id === b.id)).map((d, i) => { const s = ord.find((x) => x.id === d.id); return <div key={d.id} className="panel deuda"><button className="fila" onClick={() => setEd(d)}><span className="icat puesto">{d.saldo > 0 ? i + 1 : <Check size={20} />}</span><span><b>{d.nombre}</b><small>{!d.saldo ? t("Saldada", "Quitada") : <>{numero(d.tasa, 2).replace(/(,\d)0$/, "$1")}% {t("anual, cuota", "ao ano, parcela")} <Plata n={d.min} />{d.dia > 0 && !empezo(d, mesDe(hoy)) ? t(", primera cuota el ", ", primeira parcela em ") + fechaCorta(proximaCuota(d, hoy)) : ""}{s ? t(", termina en ", ", termina em ") + cuando(s.mes) : ""}</>}</small></span><strong><Plata n={d.saldo} /></strong></button>{d.saldo > 0 && <button className="btn sec" onClick={() => setPago(d)}><Check size={18} />{d.ultPago === mesDe(hoy) ? t("Pagada este mes. Sumar otro pago", "Paga neste mês. Somar outro pagamento") : t("Pagué la cuota", "Paguei a parcela")}</button>}</div>; })}
      <small className="nota">{t("Estimación con interés mensual sobre saldo y cuotas fijas, sin comisiones ni mora. Tu contrato manda.", "Estimativa com juros mensais sobre o saldo e parcelas fixas, sem tarifas nem multa. O que vale é o seu contrato.")}</small></>}
    <button className="btn" onClick={() => setEd({})}><Plus size={18} />{t("Agregar deuda", "Adicionar dívida")}</button>
    {pago && <HojaPago deuda={pago} onCerrar={() => setPago(null)} />}{ed && <HojaDeuda deuda={ed} onCerrar={() => setEd(null)} />}
  </>;
}

function Simular() {
  const { e, set, t, hoy, traerTasas } = useHendy();
  const [que, setQue] = useState("credito");
  const [c, setC] = useState({ p: 0, r: 24, n: 12 }), [a, setA] = useState({ p: 0, r: 6, n: 24 });
  const [x, setX] = useState({ de: "BRL", n: 100 }), [trae, setTrae] = useState("");
  const $ = (n) => plata(n, e.moneda), cr = credito(c.p, c.r, c.n), ah = ahorro(a.p, a.r, a.n), r = resumenMes(e, [], hoy);
  const T = e.tasas || REF, enG = { PYG: 1, USD: T.USD, BRL: T.BRL };
  const traer = async () => { setTrae("..."); try { await traerTasas(); setTrae(""); } catch { setTrae(t("No se pudo traer. Cargala a mano.", "Não foi possível buscar. Digite você.")); } };
  return <>
    <Segmentos etiqueta={t("Simulador", "Simulador")} valor={que} onCambio={setQue} opciones={[["credito", t("Crédito", "Crédito")], ["ahorro", t("Ahorro", "Poupança")], ["cambio", t("Cambio", "Câmbio")]]} />
    {que === "credito" && <div className="dos"><section><Numero id="cr-p" moneda valor={c.p} onCambio={(p) => setC({ ...c, p })} etiqueta={t("Cuánto pedís", "Quanto você pede")} /><div className="par"><Numero id="cr-r" dec={2} sufijo="%" valor={c.r} onCambio={(r) => setC({ ...c, r })} etiqueta={t("Tasa anual", "Taxa anual")} /><Numero id="cr-n" valor={c.n} onCambio={(n) => setC({ ...c, n })} etiqueta={t("Meses", "Meses")} /></div></section>
      <section className="res">{cr ? <><p>{t("Devolvés en total", "Você devolve no total")}</p><strong>{$(cr.total)}</strong><Barra pct={(c.p / cr.total) * 100} /><p>{t("Pediste ", "Pediu ")}{$(c.p)}{t(" y pagás ", " e paga ")}<b>{$(cr.intereses)}</b>{t(" de interés.", " de juros.")}</p><p>{t("Cuota: ", "Parcela: ")}<b>{$(cr.cuota)}</b>{r.ingreso > 0 && <>, {numero((cr.cuota / r.ingreso) * 100)}% {t("de tu ingreso", "da sua renda")}</>}.</p><p>{t("Tasa efectiva: ", "Taxa efetiva: ")}{numero(cr.efectiva, 1)}% {t("anual, sin seguros ni comisiones.", "ao ano, sem seguros nem tarifas.")}</p></> : <p>{t("Poné un monto y mirá el total antes de firmar.", "Digite um valor e veja o total antes de assinar.")}</p>}</section></div>}
    {que === "ahorro" && <div className="dos"><section><Numero id="ah-p" moneda valor={a.p} onCambio={(p) => setA({ ...a, p })} etiqueta={t("Cuánto guardás por mes", "Quanto guarda por mês")} /><div className="par"><Numero id="ah-r" dec={2} sufijo="%" valor={a.r} onCambio={(r) => setA({ ...a, r })} etiqueta={t("Tasa anual", "Taxa anual")} /><Numero id="ah-n" valor={a.n} onCambio={(n) => setA({ ...a, n })} etiqueta={t("Meses", "Meses")} /></div></section>
      <section className="res">{ah ? <><p>{t("Vas a tener", "Você terá")}</p><strong>{$(ah.total)}</strong><Barra pct={(ah.aportado / ah.total) * 100} /><p>{t("Ponés ", "Você coloca ")}{$(ah.aportado)}{t(" y ganás ", " e ganha ")}<b>{$(ah.intereses)}</b>{t(" de interés.", " de juros.")}</p><p>{t("Es un ejemplo: las tasas cambian y puede haber impuestos.", "É um exemplo: as taxas mudam e pode haver impostos.")}</p></> : <p>{t("Poné cuánto podés guardar por mes.", "Digite quanto consegue guardar por mês.")}</p>}</section></div>}
    {que === "cambio" && <div className="dos"><section><Segmentos etiqueta={t("Moneda", "Moeda")} valor={x.de} onCambio={(de) => setX({ ...x, de })} opciones={["PYG", "BRL", "USD"].map((m) => [m, MONEDAS[m].simbolo])} /><Numero key={x.de} id="fx-n" moneda={x.de} valor={x.n} onCambio={(n) => setX({ ...x, n })} etiqueta={t("Monto", "Valor")} />
      <div className="par"><Numero id="fx-usd" moneda="PYG" valor={T.USD} onCambio={(USD) => USD && set({ tasas: { ...T, USD, fecha: hoy } })} etiqueta={t("1 dólar vale", "1 dólar vale")} /><Numero id="fx-brl" moneda="PYG" valor={T.BRL} onCambio={(BRL) => BRL && set({ tasas: { ...T, BRL, fecha: hoy } })} etiqueta={t("1 real vale", "1 real vale")} /></div>
      {!EN_ARTIFACT && <button className="btn sec" onClick={traer}>{t("Traer cotización de hoy", "Buscar cotação de hoje")}</button>}{trae && <small className="nota" role="status">{trae}</small>}</section>
      <section className="res">{["PYG", "BRL", "USD"].filter((m) => m !== x.de).map((m) => <p key={m}><strong>{plata((x.n * enG[x.de]) / enG[m], m)}</strong></p>)}<p>{T.fecha ? t("Cotización de referencia del ", "Cotação de referência de ") + fechaCorta(T.fecha) + "/" + T.fecha.slice(0, 4) : t("Cotización cargada por vos", "Cotação digitada por você")}. {t("Cada casa de cambio tiene su precio de compra y venta.", "Cada casa de câmbio tem seu preço de compra e venda.")}</p>{!EN_ARTIFACT && <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Rates By Exchange Rate API</a>}</section></div>}
  </>;
}

export default function Plan() {
  const { t, sub, setSub } = useHendy();
  const debe = sub === "medeben", v = debe ? "deudas" : ["metas", "fijos", "deudas", "simular"].includes(sub) ? sub : "metas";
  return <div className="ancho cuerpo"><header className="cab"><h1>{t("Tu plan", "Seu plano")}</h1></header>
    <Segmentos etiqueta={t("Sección", "Seção")} valor={v} onCambio={setSub} opciones={[["metas", t("Metas", "Metas")], ["fijos", t("Fijos", "Fixos")], ["deudas", t("Deudas", "Dívidas")], ["simular", t("Simular", "Simular")]]} />
    <div className="pila">{v === "metas" ? <Metas /> : v === "fijos" ? <Fijos /> : v === "deudas" ? <><Segmentos etiqueta={t("Qué deudas ver", "Que dívidas ver")} valor={debe} onCambio={(x) => setSub(x ? "medeben" : "deudas")} opciones={[[false, t("Yo debo", "Eu devo")], [true, t("Me deben", "Me devem")]]} />{debe ? <Cobros /> : <Deudas />}</> : <Simular />}</div></div>;
}
