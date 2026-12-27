// La plata que la persona tiene de verdad mientras espera cobrar. Así "hoy podés gastar" no cuenta un sueldo que no llegó.
import { useState } from "react";
import { Clock, Wallet } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja, Numero, Texto } from "../componentes.jsx";
import { neto } from "../lib/calculos.js";
import { plata } from "../lib/dinero.js";
import { diasDelMes, fechaCorta, mesDe, nombreMes, sumarDias } from "../lib/fecha.js";

function HojaCaja({ mano, onCerrar }) {
  const { e, movs, set, t, hoy, avisar } = useHendy(), manana = sumarDias(hoy, 1);
  const finMes = mesDe(hoy) + "-" + diasDelMes(mesDe(hoy));
  const [n, setN] = useState(mano ? Math.max(0, mano.tiene) : 0), [cobro, setCobro] = useState(mano ? mano.cobro : finMes > hoy ? finMes : manana), ok = cobro >= manana;
  return <Hoja titulo={t("Tu plata de hoy", "Seu dinheiro de hoje")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!ok) return; set({ caja: { n, neto: neto(movs), cobro } }); avisar(t("Listo, ya calculo con lo que tenés", "Pronto, já calculo com o que você tem")); onCerrar(); }}>
      <Numero grande id="caja-n" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("¿Cuánta plata tenés para vivir hasta cobrar?", "Quanto você tem para viver até receber?")} ayuda={t("Efectivo y cuentas. No sumes lo que guardás para tus metas.", "Dinheiro e contas. Não some o que guarda para suas metas.")} />
      <Texto id="caja-dia" type="date" min={manana} etiqueta={t("¿Qué día cobrás?", "Que dia você recebe?")} valor={cobro} onCambio={setCobro} />
      <p className="nota">{t("Desde ahora resto lo que gastes y sumo lo que te entre.", "A partir de agora desconto o que você gastar e somo o que entrar.")}</p>
      <button className="btn" disabled={!ok}>{t("Calcular mi día", "Calcular meu dia")}</button>
    </form></Hoja>;
}

export default function Caja({ falta, mano }) {
  const { e, t, hoy, abrirMov } = useHendy(), [ver, setVer] = useState(false), $ = (n) => plata(n, e.moneda);
  const cobre = <button className={"btn" + (mano ? " sec" : "")} onClick={() => abrirMov({ tipo: "i", cat: "sueldo", monto: falta, aparte: false })}>{t("Ya cobré", "Já recebi")}</button>;
  return <section className="panel todo caja-hoy"><span className="icat">{mano ? <Wallet size={20} /> : <Clock size={20} />}</span><div>
    {mano ? <><h2>{t(`Tenés ${$(Math.max(0, mano.tiene))}`, `Você tem ${$(Math.max(0, mano.tiene))}`)}</h2><p>{mano.reservado > 0 ? t(`Cobrás el ${fechaCorta(mano.cobro)}. Antes vencen pagos por ${$(mano.reservado)}, ya están apartados.`, `Você recebe em ${fechaCorta(mano.cobro)}. Antes vencem pagamentos de ${$(mano.reservado)}, já separados.`) : t(`Cobrás el ${fechaCorta(mano.cobro)}.`, `Você recebe em ${fechaCorta(mano.cobro)}.`)}</p></>
      : <><h2>{t(`¿Ya cobraste los ${$(falta)} de ${nombreMes(hoy, "es")}?`, `Você já recebeu os ${$(falta)} de ${nombreMes(hoy, "pt")}?`)}</h2><p>{t("Si todavía no, decime cuánta plata tenés y calculo con eso.", "Se ainda não, me diga quanto você tem e eu calculo com isso.")}</p></>}
    <div className="acciones">{mano && <button className="btn sec" onClick={() => setVer(true)}>{t("Actualizar", "Atualizar")}</button>}{cobre}{!mano && <button className="btn sec" onClick={() => setVer(true)}>{t("Todavía no", "Ainda não")}</button>}</div></div>
    {ver && <HojaCaja mano={mano} onCerrar={() => setVer(false)} />}</section>;
}
