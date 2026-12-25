// Cuánto apartar por mes. Se elige al empezar y se cambia desde Plan > Metas.
import { useState } from "react";
import { useHendy } from "../ctx.js";
import { Hoja, Numero, Segmentos } from "../componentes.jsx";
import { plata } from "../lib/dinero.js";

export function ElegirAhorro({ pct, onCambio, ingreso }) {
  const { e, t } = useHendy();
  return <><span className="et">{t("¿Cuánto querés ahorrar por mes?", "Quanto você quer poupar por mês?")}</span>
    <Segmentos etiqueta={t("Porcentaje de ahorro", "Porcentagem de poupança")} valor={pct} onCambio={onCambio} opciones={[5, 10, 15, 20].map((n) => [n, n + "%"])} />
    {ingreso > 0 && <p className="nota">{t("Apartás ", "Você separa ")}<b>{plata((ingreso * pct) / 100, e.moneda)}</b>{t(" y te quedan ", " e ficam ")}<b>{plata(ingreso * (1 - pct / 100), e.moneda)}</b>{t(" para gastar.", " para gastar.")}</p>}</>;
}

export function HojaAhorro({ onCerrar }) {
  const { e, set, t, avisar } = useHendy();
  const [pct, setPct] = useState(e.ahorroPct), [ing, setIng] = useState(e.ingreso), antes = { ahorroPct: e.ahorroPct, ingreso: e.ingreso };
  return <Hoja titulo={t("Tu ahorro del mes", "Sua poupança do mês")} onCerrar={onCerrar}>
    <form onSubmit={(ev) => { ev.preventDefault(); if (pct > 80) return; set({ ahorroPct: pct, ingreso: ing }); avisar(t(`Ahora apartás el ${pct}%`, `Agora você separa ${pct}%`), () => set(antes)); onCerrar(); }}>
      {!e.ingreso && <Numero id="aho-ing" moneda valor={ing} onCambio={setIng} etiqueta={t("¿Cuánto te entra por mes?", "Quanto entra por mês?")} />}
      <ElegirAhorro pct={pct} onCambio={setPct} ingreso={ing} />
      <Numero id="aho-pct" sufijo="%" valor={pct} onCambio={setPct} etiqueta={t("Otro porcentaje", "Outra porcentagem")} ayuda={pct > 80 ? t("Hasta 80%, para que te quede con qué vivir.", "Até 80%, para sobrar para viver.") : t("Empezar con 5% está muy bien. Lo que vale es repetirlo cada mes.", "Começar com 5% está ótimo. O que vale é repetir todo mês.")} />
      <button className="btn" disabled={pct > 80}>{t("Guardar", "Salvar")}</button>
    </form></Hoja>;
}
