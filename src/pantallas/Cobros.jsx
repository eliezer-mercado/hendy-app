// Me deben: sueldos atrasados, clientes que no pagaron y plata prestada.
import { useState } from "react";
import { Banknote, Briefcase, Check, HandCoins, MessageCircle, Plus } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja, Numero, Segmentos, Texto, Vacio } from "../componentes.jsx";
import { cobros } from "../lib/calculos.js";
import { plata } from "../lib/dinero.js";
import { nuevoId } from "../lib/estado.js";
import { fechaCorta } from "../lib/fecha.js";

const CLASES = { sueldo: [Banknote, "Sueldo", "Salário"], cliente: [Briefcase, "Cliente", "Cliente"], prestamo: [HandCoins, "Préstamo", "Empréstimo"] };

export function HojaCobro({ cobro, onCerrar }) {
  const { e, set, t, avisar } = useHendy();
  const [f, setF] = useState(() => ({ quien: "", clase: "sueldo", saldo: 0, fecha: "", ...cobro })), pon = (x) => setF((v) => ({ ...v, ...x })), ok = f.quien.trim() && f.saldo > 0;
  return <Hoja titulo={f.id ? t("Editar lo que te deben", "Editar o que te devem") : t("Alguien me debe", "Alguém me deve")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!ok) return; const x = { ...f, quien: f.quien.trim() }; set((s) => ({ cobros: f.id ? s.cobros.map((c) => (c.id === f.id ? x : c)) : [...s.cobros, { ...x, id: nuevoId() }] })); avisar(t("Guardado en Me deben", "Salvo em Me devem")); onCerrar(); }}>
      <span className="et">{t("¿De qué es?", "Do que é?")}</span><Segmentos etiqueta={t("Tipo", "Tipo")} valor={f.clase} onCambio={(clase) => pon({ clase })} opciones={Object.entries(CLASES).map(([k, [, a, b]]) => [k, t(a, b)])} />
      <Texto id="cobro-quien" etiqueta={t("¿Quién te debe?", "Quem te deve?")} valor={f.quien} onCambio={(quien) => pon({ quien })} maxLength={50} />
      <Numero id="cobro-monto" moneda valor={f.saldo} onCambio={(saldo) => pon({ saldo })} etiqueta={t("¿Cuánto te falta cobrar?", "Quanto falta receber?")} />
      <Texto id="cobro-fecha" type="date" etiqueta={t("¿Cuándo tenía que pagarte? (opcional)", "Quando deveria pagar? (opcional)")} valor={f.fecha} onCambio={(fecha) => pon({ fecha })} />
      <button className="btn" disabled={!ok}>{t("Guardar", "Salvar")}</button>
      {f.id && <button type="button" className="btn sec peligro" onClick={() => { const antes = e.cobros; set({ cobros: e.cobros.filter((c) => c.id !== f.id) }); avisar(t("Borrado de Me deben", "Apagado de Me devem"), () => set({ cobros: antes })); onCerrar(); }}>{t("Borrar", "Apagar")}</button>}
    </form></Hoja>;
}

function HojaMePago({ cobro, onCerrar }) {
  const { e, t, cobrar } = useHendy(), [n, setN] = useState(cobro.saldo), [anotar, setAnotar] = useState(true), queda = Math.max(0, cobro.saldo - n);
  return <Hoja titulo={cobro.quien + t(" me pagó", " me pagou")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!n) return; cobrar(cobro, n, anotar); onCerrar(); }}>
      <Numero grande id="mepago-monto" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("¿Cuánto te pagó?", "Quanto pagou?")} ayuda={queda > 0 ? t("Todavía te va a deber ", "Ainda vai te dever ") + plata(queda, e.moneda) : t("Con esto queda al día.", "Com isso fica em dia.")} />
      <span className="et">{t("¿Lo sumo a tus ingresos?", "Somo à sua renda?")}</span><Segmentos etiqueta={t("Sumar a ingresos", "Somar à renda")} valor={anotar} onCambio={setAnotar} opciones={[[true, t("Sí, sumalo", "Sim, some")], [false, t("Ya lo anoté", "Já anotei")]]} />
      <button className="btn" disabled={!n}>{t("Listo, cobrado", "Pronto, recebido")}</button>
    </form></Hoja>;
}

export default function Cobros() {
  const { e, t, hoy } = useHendy(), [ed, setEd] = useState(null), [pago, setPago] = useState(null), $ = (n) => plata(n, e.moneda);
  const { lista, total, vencido } = cobros(e, hoy);
  const texto = (c) => { const d = c.fecha && c.atraso > 0 ? t(" desde el ", " desde ") + fechaCorta(c.fecha) : "";
    return c.clase === "sueldo" ? t(`Hola, ¿cómo estás? Te escribo por mi sueldo, que quedó pendiente${d} (${$(c.saldo)}). ¿Me podés decir qué día me lo pagás? Así me organizo. ¡Gracias!`, `Oi, tudo bem? Estou escrevendo sobre o meu salário, que ficou pendente${d} (${$(c.saldo)}). Você consegue me dizer em que dia sai? Assim eu me organizo. Obrigado!`)
      : c.clase === "cliente" ? t(`Hola, ¿cómo estás? Te escribo por el pago de ${$(c.saldo)} que quedó pendiente${d}. ¿Qué día te viene bien pagarlo? ¡Gracias!`, `Oi, tudo bem? Estou escrevendo sobre o pagamento de ${$(c.saldo)} que ficou pendente${d}. Que dia fica bom para você? Obrigado!`)
      : t(`Hola, ¿cómo estás? Te escribo por los ${$(c.saldo)} que te presté. ¿Cuándo me los podrías devolver? Si te queda mejor en partes, lo vemos. ¡Gracias!`, `Oi, tudo bem? Estou escrevendo sobre os ${$(c.saldo)} que te emprestei. Quando você consegue devolver? Se for melhor em partes, a gente combina. Obrigado!`); };
  const cuando = (c) => (!c.fecha ? t("Sin fecha", "Sem data") : c.atraso > 0 ? t(`Atrasado ${c.atraso} ${c.atraso === 1 ? "día" : "días"}`, `Atrasado ${c.atraso} ${c.atraso === 1 ? "dia" : "dias"}`) : t("Para el ", "Para ") + fechaCorta(c.fecha));
  return <>
    {!lista.length ? <Vacio titulo={t("¿Alguien te debe plata?", "Alguém te deve dinheiro?")} texto={t("Un sueldo atrasado, un cliente, algo que prestaste. Anotalo para no perderlo de vista. Tataí no lo cuenta como plata tuya hasta que lo cobres.", "Um salário atrasado, um cliente, algo que você emprestou. Anote para não perder de vista. O Tataí não conta como dinheiro seu até você receber.")} />
      : <section className="salida medeben"><div><p>{t("Te deben", "Te devem")}</p><strong>{$(total)}</strong><p>{vencido > 0 ? t(`${$(vencido)} ya tendrían que haberte pagado.`, `${$(vencido)} já deveriam ter sido pagos.`) : t("Nada atrasado por ahora.", "Nada atrasado por enquanto.")} {t("No lo sumo a tu plata hasta que lo cobres.", "Não somo ao seu dinheiro até você receber.")}</p></div></section>}
    {lista.map((c) => { const I = CLASES[c.clase][0]; return <div key={c.id} className="panel deuda cobro"><button className="fila" onClick={() => setEd(e.cobros.find((x) => x.id === c.id))}><span className="icat puesto"><I size={20} /></span><span><b>{c.quien}</b><small>{t(CLASES[c.clase][1], CLASES[c.clase][2])}. <span className={c.atraso > 0 ? "tarde" : ""}>{cuando(c)}</span></small></span><strong>{$(c.saldo)}</strong></button>
      <div className="acciones"><button className="btn sec" onClick={() => setPago(c)}><Check size={18} />{t("Me pagó", "Me pagou")}</button><a className="btn sec" target="_blank" rel="noreferrer" href={"https://wa.me/?text=" + encodeURIComponent(texto(c))}><MessageCircle size={18} />{t("Recordarle", "Lembrar")}</a></div></div>; })}
    <button className="btn" onClick={() => setEd({})}><Plus size={18} />{t("Agregar", "Adicionar")}</button>
    {ed && <HojaCobro cobro={ed} onCerrar={() => setEd(null)} />}{pago && <HojaMePago cobro={pago} onCerrar={() => setPago(null)} />}
  </>;
}
