// La plata que la persona tiene de verdad mientras espera cobrar. Así "hoy podés gastar" no cuenta un sueldo que no llegó.
import { useState } from "react";
import { Clock, Wallet } from "lucide-react";
import { useHendy } from "../ctx.js";
import { Hoja, Numero, Texto } from "../componentes.jsx";
import { HojaCobro } from "./Cobros.jsx";
import { HojaCuadrar } from "./Cuadrar.jsx";
import { contar, esperado, neto } from "../lib/calculos.js";
import { plata } from "../lib/dinero.js";
import { fechaCorta, mesDe, nombreMes, sumarDias, sumarMeses } from "../lib/fecha.js";

function HojaCaja({ mano, onCerrar }) {
  const { e, movs, set, t, hoy, avisar } = useHendy(), manana = sumarDias(hoy, 1);
  const dia5 = (Number(hoy.slice(8, 10)) < 5 ? mesDe(hoy) : sumarMeses(mesDe(hoy), 1)) + "-05"; // lo más común es cobrar hasta el 5
  const [n, setN] = useState(mano ? Math.max(0, mano.tiene) : e.cuenta ? Math.max(0, esperado(e.cuenta, movs, e.metas)) : 0), [cobro, setCobro] = useState(mano ? mano.cobro : dia5), ok = cobro >= manana;
  return <Hoja titulo={t("Tu plata de hoy", "Seu dinheiro de hoje")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (!ok) return; set({ caja: { n, neto: neto(movs), cobro }, cuenta: contar(movs, n, hoy, 0, e.metas) }); avisar(t("Listo, ya calculo con lo que tenés", "Pronto, agora calculo com o que você tem")); onCerrar(); }}>
      <Numero grande id="caja-n" moneda autoFocus valor={n} onCambio={setN} etiqueta={t("¿Cuánta plata tenés hoy para vivir?", "Quanto dinheiro você tem hoje para viver?")} ayuda={t("Efectivo y cuentas. No sumes lo que guardás para tus metas.", "Dinheiro e contas. Não some o que guarda para suas metas.")} />
      <Texto id="caja-dia" type="date" min={manana} etiqueta={t("¿Hasta qué día te tiene que alcanzar?", "Até que dia precisa durar?")} valor={cobro} onCambio={setCobro} />
      <p className="nota">{t("Poné el día que cobrás. ¿Está atrasado y no sabés cuándo llega? Elegí un plazo con margen:", "Coloque o dia em que recebe. Está atrasado e você não sabe quando chega? Escolha um prazo com folga:")}</p>
      <div className="chips">{[7, 15, 30].map((d) => <button type="button" key={d} aria-pressed={cobro === sumarDias(hoy, d)} onClick={() => setCobro(sumarDias(hoy, d))}>{d} {t("días", "dias")}</button>)}</div>
      <p className="nota">{t("Desde ahora resto lo que gastes o guardes en tus metas, y sumo lo que te entre.", "A partir de agora desconto o que você gastar ou guardar nas metas, e somo o que entrar.")}</p>
      <button className="btn" disabled={!ok}>{t("Calcular mi día", "Calcular meu dia")}</button>
    </form></Hoja>;
}

export default function Caja({ falta, mano }) {
  const { e, t, hoy, abrirMov, ir } = useHendy(), [ver, setVer] = useState(false), [deben, setDeben] = useState(false), [banco, setBanco] = useState(false), ya = (e.cobros || []).some((c) => c.clase === "sueldo" && c.saldo > 0), $ = (n) => plata(n, e.moneda);
  const cobre = <button className={"btn" + (mano ? " sec" : "")} onClick={() => (ya ? ir("plan", "medeben") : abrirMov({ tipo: "i", cat: "sueldo", monto: falta, aparte: false }))}>{t("Ya cobré", "Já recebi")}</button>;
  return <section className="panel todo caja-hoy"><span className="icat">{mano ? <Wallet size={20} /> : <Clock size={20} />}</span><div>
    {mano ? <><h2>{t(`Tenés ${$(Math.max(0, mano.tiene))}`, `Você tem ${$(Math.max(0, mano.tiene))}`)}</h2><p>{mano.reservado > 0 ? t(`Tiene que alcanzarte hasta el ${fechaCorta(mano.cobro)}. Antes vencen pagos por ${$(mano.reservado)}, ya están apartados.`, `Precisa durar até ${fechaCorta(mano.cobro)}. Antes vencem pagamentos de ${$(mano.reservado)}, já separados.`) : t(`Tiene que alcanzarte hasta el ${fechaCorta(mano.cobro)}.`, `Precisa durar até ${fechaCorta(mano.cobro)}.`)}</p></>
      : <><h2>{t(`¿Ya te entraron los ${$(falta)} que esperás en ${nombreMes(hoy, "es")}?`, `Já entraram os ${$(falta)} que você espera em ${nombreMes(hoy, "pt")}?`)}</h2><p>{t("Si todavía no, decime cuánta plata tenés y calculo con eso.", "Se ainda não, me diga quanto você tem e eu calculo com isso.")}</p></>}
    <div className="acciones">{mano && <button className="btn sec" onClick={() => setVer(true)}>{t("Actualizar", "Atualizar")}</button>}{cobre}{!mano && <button className="btn sec" onClick={() => setVer(true)}>{t("Todavía no", "Ainda não")}</button>}</div>
    {mano && <button className="enlace" onClick={() => setBanco(true)}>{t("¿Cuadra con tu banco?", "Bate com o seu banco?")}</button>}{" "}{ya ? <button className="enlace" onClick={() => ir("plan", "medeben")}>{t("Ver lo que me deben", "Ver o que me devem")}</button> : Number(hoy.slice(8, 10)) > 5 && <button className="enlace" onClick={() => setDeben(true)}>{t("Está atrasado: llevarlo a Me deben", "Está atrasado: levar para Me devem")}</button>}</div>
    {deben && <HojaCobro cobro={{ clase: "sueldo", saldo: falta, fecha: mesDe(hoy) + "-05" }} onCerrar={() => setDeben(false)} />}
    {banco && <HojaCuadrar onCerrar={() => setBanco(false)} />}
    {ver && <HojaCaja mano={mano} onCerrar={() => setVer(false)} />}</section>;
}
