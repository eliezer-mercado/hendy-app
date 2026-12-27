import { useState } from "react";
import { useHendy } from "../ctx.js";
import { Hoja, IconoCat } from "../componentes.jsx";
import { cierre } from "../lib/calculos.js";
import { cat } from "../data/categorias.js";
import { plata } from "../lib/dinero.js";
import { diasDelMes, nombreMes, sumarMeses } from "../lib/fecha.js";

// Resumen gratis del mes terminado. Con Pro, la IA escribe el análisis y el plan del mes siguiente (una vez por mes).
export default function Cierre({ mes, onCerrar }) {
  const { e, movs, t, hoy, pro, preguntar, set, ir } = useHendy();
  const [c, setC] = useState(false), [err, setErr] = useState(false);
  const r = cierre(e, movs, mes, hoy), $ = (n) => plata(n, e.moneda), nom = nombreMes(mes, e.lang), txt = (e.cierres || {})[mes];
  const dif = r.gastado - r.antes;
  const pedir = async () => {
    setC(true); setErr(false);
    const datos = `${mes}: ingreso ${$(r.ingreso)}, gastado ${$(r.gastado)}, mes anterior ${$(r.antes)}. ` + r.top.map((x) => `${cat(x.id).es} ${$(x.x)} (antes ${$(x.antes)}${x.limite ? ", límite " + $(x.limite) : ""})`).join("; ");
    try {
      const a = await preguntar([{ role: "user", content: t("Hacé el cierre de este mes ya terminado con estos números: ", "Faça o fechamento deste mês já encerrado com estes números: ") + datos + t(". En el primer párrafo, qué pasó y por qué importa. En el segundo, dónde se fue lo que más cambió. En el tercero, un plan para el mes siguiente con dos montos concretos.", ". No primeiro parágrafo, o que aconteceu e por que importa. No segundo, onde foi o que mais mudou. No terceiro, um plano para o mês seguinte com dois valores concretos.") }]);
      set((s) => ({ cierres: { ...s.cierres, [mes]: a } }));
    } catch { setErr(true); }
    setC(false);
  };
  return <Hoja titulo={t("Cierre de ", "Fechamento de ") + nom} onCerrar={onCerrar}>
    {r.ingreso > 0 ? <p className="cierre-cifra">{r.sobro >= 0 ? t("Te sobraron", "Sobraram") : t("Gastaste de más", "Você gastou a mais")}<strong>{$(Math.abs(r.sobro))}</strong></p> : <p className="cierre-cifra">{t("Gastaste", "Você gastou")}<strong>{$(r.gastado)}</strong></p>}
    {r.ingreso > 0 && <p>{r.sobro >= r.apartar ? t(`Llegaste a tu objetivo de ahorro de ${$(r.apartar)}.`, `Você chegou ao objetivo de poupança de ${$(r.apartar)}.`) : r.sobro >= 0 ? t(`Tu objetivo era apartar ${$(r.apartar)}. Faltaron ${$(r.apartar - r.sobro)}.`, `Seu objetivo era separar ${$(r.apartar)}. Faltaram ${$(r.apartar - r.sobro)}.`) : t("No es para castigarte: ahora sabés de cuánto es el ajuste.", "Não é para se culpar: agora você sabe o tamanho do ajuste.")}</p>}
    <div className="cuenta">{r.ingreso > 0 && <div><span>{t("Ingreso", "Renda")}</span><b>{$(r.ingreso)}</b></div>}<div><span>{t("Gastaste", "Você gastou")}</span><b>{$(r.gastado)}</b></div>{r.antes > 0 && <div><span>{t("Contra ", "Contra ")}{nombreMes(sumarMeses(mes, -1), e.lang)}</span><b>{dif > 0 ? "+" : ""}{$(dif)}</b></div>}<div><span>{t("Días que anotaste", "Dias em que anotou")}</span><b>{r.anotados} {t("de", "de")} {diasDelMes(mes)}</b></div></div>
    <h3 className="mt">{t("En qué se fue más", "Para onde foi mais")}</h3>
    {r.top.slice(0, 3).map((x) => <div className="cambio" key={x.id}><IconoCat id={x.id} /><span><b>{cat(x.id)[e.lang]}</b><small>{!x.antes ? t("Sin gasto el mes anterior", "Sem gasto no mês anterior") : x.x === x.antes ? t("Igual que el mes anterior", "Igual ao mês anterior") : (x.x > x.antes ? t("Subió ", "Subiu ") : t("Bajó ", "Caiu ")) + $(Math.abs(x.x - x.antes))}</small></span><strong>{$(x.x)}</strong></div>)}
    <section className="medida"><h3>{t("Análisis y plan para ", "Análise e plano para ")}{nombreMes(sumarMeses(mes, 1), e.lang)}</h3>
      {txt ? txt.split(/\n+/).filter(Boolean).map((p, i) => <p key={i} className={i ? "" : "mt"}>{p}</p>) : <><p>{pro ? t("El Coach lee este cierre y te propone dos cambios con monto.", "O Coach lê este fechamento e propõe duas mudanças, com valores.") : t("Con Pro, el Coach lee este cierre y te propone dos cambios con monto para el mes siguiente.", "Com o Pro, o Coach lê este fechamento e propõe duas mudanças, com valores, para o mês seguinte.")}</p><button className="btn" disabled={c} onClick={pro ? pedir : () => { onCerrar(); ir("pro"); }}>{c ? t("Escribiendo...", "Escrevendo...") : pro ? t("Hacer mi análisis", "Fazer minha análise") : t("Ver Hendy Pro", "Ver Hendy Pro")}</button></>}
      {err && <p className="alerta" role="alert">{t("No se pudo escribir ahora. Probá en un rato.", "Não foi possível escrever agora. Tente daqui a pouco.")}</p>}</section>
  </Hoja>;
}
