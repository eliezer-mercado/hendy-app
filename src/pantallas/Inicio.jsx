import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, Calculator, CalendarCheck, CalendarClock, Check, CircleCheckBig, CloudUpload, Eye, Flame, GraduationCap, PiggyBank, Plus, Sparkles, ThumbsUp, TriangleAlert } from "lucide-react";
import { useHendy, EN_ARTIFACT, PRO } from "../ctx.js";
import { Barra, Numero, IconoCat } from "../componentes.jsx";
import Tablero, { Anillo } from "./Tablero.jsx";
import { ListaPagos } from "./Fijos.jsx";
import Cierre from "./Cierre.jsx";
import Caja from "./Caja.jsx";
import Cuadrar from "./Cuadrar.jsx";
import { acumulado, avisos, cierre, deBase, enMano, porEntrar, semana, limitesSugeridos, nivel, proximaLeccion, puntaje, temaDe, resumenMes, vencimientos } from "../lib/calculos.js";
import { MONEDAS, plata } from "../lib/dinero.js";
import { diaRelativo, fechaCorta, mesDe, nombreMes, sumarMeses } from "../lib/fecha.js";
import { cat } from "../data/categorias.js";

function Curva({ r }) {
  const { t, e } = useHendy();
  const ref = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => { const ro = new ResizeObserver(([x]) => setW(Math.max(260, x.contentRect.width))); ro.observe(ref.current); return () => ro.disconnect(); }, []);
  const h = 210, izq = 4, der = 4, base = h - 26, alto = base - 24;
  const ac = acumulado(r);
  const max = Math.max(r.presupuesto, r.proyeccion, 1) * 1.04;
  const x = (d) => izq + ((w - izq - der) * d) / r.dias, y = (v) => base - (alto * v) / max;
  const linea = "M" + [[0, 0], ...ac.map((v, i) => [i + 1, v])].map(([d, v]) => x(d).toFixed(1) + " " + y(v).toFixed(1)).join("L");
  const fin = ac[ac.length - 1] || 0;
  const aLaDer = x(r.dia) > w * 0.55;
  return (
    <div ref={ref} className="curva">
      <svg width={w} height={h} role="img" aria-label={t(`Gastaste ${plata(fin, e.moneda)} hasta el día ${r.dia}. Presupuesto ${plata(r.presupuesto, e.moneda)}. Proyección ${plata(r.proyeccion, e.moneda)}.`, `Você gastou ${plata(fin, e.moneda)} até o dia ${r.dia}. Orçamento ${plata(r.presupuesto, e.moneda)}. Projeção ${plata(r.proyeccion, e.moneda)}.`)}>
        <line x1={izq} x2={w - der} y1={base} y2={base} stroke="var(--linea)" />
        <line x1={izq} x2={w - der} y1={y(r.presupuesto)} y2={y(r.presupuesto)} stroke="var(--tinta)" strokeWidth="1.5" strokeDasharray="2 5" />
        <text x={izq} y={y(r.presupuesto) - 7}>{t("Tu límite", "Seu limite")} {plata(r.presupuesto, e.moneda)}</text>
        <defs><linearGradient id="gCurva" x2="0" y2="1"><stop stopColor="#ff5533" stopOpacity=".45" /><stop offset="1" stopColor="#ff5533" stopOpacity="0" /></linearGradient></defs><path d={linea + `L${x(r.dia)} ${base}L${x(0)} ${base}Z`} fill="url(#gCurva)" />
        <path d={linea} fill="none" stroke="var(--rojo)" strokeWidth="3" strokeLinejoin="round" />
        {r.dia < r.dias && <path d={`M${x(r.dia)} ${y(fin)}L${x(r.dias)} ${y(r.proyeccion)}`} stroke="var(--rojo)" strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" />}
        <circle cx={x(r.dia)} cy={y(fin)} r="5.5" fill="var(--rojo)" stroke="var(--fondo)" strokeWidth="2" />
        <text x={x(r.dia) + (aLaDer ? -10 : 10)} y={Math.min(base - 8, y(fin) + 26)} textAnchor={aLaDer ? "end" : "start"} className="fuerte">{t("Hoy", "Hoje")} {plata(fin, e.moneda)}</text>
        <text x={izq} y={h - 6}>1</text><text x={w - der} y={h - 6} textAnchor="end">{r.dias}</text>
      </svg>
    </div>
  );
}

export function PedirIngreso() {
  const { e, set, t } = useHendy();
  const [n, setN] = useState(e.ingreso);
  return (
    <form className="pedir" onSubmit={(ev) => { ev.preventDefault(); if (n > 0) set({ ingreso: n, limites: Object.keys(e.limites).length ? e.limites : limitesSugeridos(n * (1 - e.ahorroPct / 100), MONEDAS[e.moneda].paso) }); }}>
      <Numero id="ingreso-inicio" moneda valor={n} onCambio={setN} etiqueta={t("¿Cuánto te entra por mes, más o menos?", "Quanto entra por mês, mais ou menos?")} ayuda={t("Si cambia cada mes, poné el de un mes flojo.", "Se muda todo mês, coloque o de um mês fraco.")} />
      <button className="btn" disabled={!n}>{t("Calcular mi día", "Calcular meu dia")}</button>
    </form>
  );
}

const PARTES = { gastos: ["Gastos", "Gastos"], ahorro: ["Ahorro", "Poupança"], deudas: ["Deudas", "Dívidas"], aprende: ["Aprendizaje", "Aprendizado"], constancia: ["Constancia", "Constância"] };

export default function Inicio() {
  const { e, movs, t, ir, abrirMov, mision, hoy, pro, setBorrador, demo, cuenta, abrirCuenta } = useHendy();
  const [sinCta, setSinCta] = useState(() => { try { return !!localStorage.getItem("hendy_sin_cuenta"); } catch { return true; } });
  const [cie, setCie] = useState(false), previo = sumarMeses(mesDe(hoy), -1);
  const r = resumenMes(e, movs, hoy);
  const $ = (n) => plata(n, e.moneda);
  const p = puntaje(e, movs, hoy), nv = nivel(p.total);
  const ins = avisos(e, movs, $, e.lang, hoy);
  const sig = proximaLeccion(e, hoy, pro), sem = semana(e, hoy);
  const mal = r.presupuesto > 0 && r.gastos.length >= 3 && r.proyeccion > r.presupuesto;
  const venc = vencimientos(e, movs, hoy), prox = venc.filter((v) => !v.pagado && v.faltan <= 7).slice(0, 4);
  const pedirPlan = () => { setBorrador(t(`A este ritmo me paso ${$(r.proyeccion - r.presupuesto)} este mes. Armame un plan de recorte con mis categorías para lo que queda.`, `Nesse ritmo passo ${$(r.proyeccion - r.presupuesto)} neste mês. Monte um plano de corte com minhas categorias para o que resta.`)); ir("coach"); };
  const ultimos = movs.filter((m) => !m.del && m.fecha <= hoy).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.ts - a.ts).slice(0, 4);
  const floja = [...p.partes].sort((a, b) => b.max - b.pts - (a.max - a.pts))[0];
  const TIPS = {
    gastos: [t("Anotá tus gastos y mantenelos bajo tu límite.", "Anote seus gastos e fique abaixo do limite."), "gastos"],
    ahorro: [t("Sumá aportes a tus metas. El máximo llega con 3 meses de gastos guardados.", "Guarde dinheiro nas suas metas. O máximo chega com 3 meses de gastos guardados."), "plan"],
    deudas: [t("Cargá tus deudas y seguí el plan para bajar las cuotas.", "Cadastre suas dívidas e siga o plano para baixar as parcelas."), "plan-deudas"],
    aprende: [t("Cada lección aprobada suma.", "Cada lição aprovada soma."), "academia"],
    constancia: [t("Usá Tataí 10 días de los últimos 14.", "Use o Tataí 10 dias dos últimos 14."), "gastos"],
  };
  const FRASE = {
    fuego: t("Tu mes está hendy. Bajá el ritmo y la llama baja.", "Seu mês está em chamas. Diminua o ritmo e a chama baixa."),
    tibio: t("Vas justo. Un par de días tranquilos te dan aire.", "Está no limite. Uns dias tranquilos dão folga."),
    calma: t("Llama bajo control. Seguí así.", "Chama sob controle. Continue assim."),
  };
  const falta = porEntrar(r), mano = enMano(e, movs, r, hoy), dc = mano && fechaCorta(mano.cobro), manda = mano && mano.hoyQueda < r.hoyQueda;
  // [título, cifra, frase]: siempre tienen que decir lo mismo entre sí.
  const H = r.queda < 0 ? [t("Este mes te pasaste", "Neste mês você passou"), -r.queda, FRASE.fuego]
    : r.libre < 0 ? [t("Para tus gastos fijos te faltan", "Para seus gastos fixos faltam"), -r.libre, t("Lo que queda no alcanza para lo fijo que falta pagar.", "O que resta não cobre os fixos que faltam pagar.")]
    : mano && mano.libre < 0 ? [t(`Hasta el ${dc} te faltan`, `Até ${dc} faltam`), -mano.libre, t(`Lo que tenés no cubre los pagos que vencen antes del ${dc}.`, `O que você tem não cobre os pagamentos que vencem antes de ${dc}.`)]
    : manda && mano.hoyQueda >= 0 ? [t("Hoy podés gastar", "Hoje você pode gastar"), mano.hoyQueda, t(`Así, lo que tenés te alcanza hasta el ${dc}.`, `Assim, o que você tem dura até ${dc}.`)]
    : manda ? [mano.dias > 1 ? t("Desde mañana, por día", "A partir de amanhã, por dia") : t("Te queda", "Resta"), mano.dias > 1 ? mano.desdeManana : mano.libre, t(`Lo de hoy ya lo usaste. Así te alcanza hasta el ${dc}.`, `O de hoje você já usou. Assim dura até ${dc}.`)]
    : falta > 0 && !mano && r.hoyQueda >= 0 ? [t("Según tu plan, hoy podés gastar", "Pelo seu plano, hoje você pode gastar"), r.hoyQueda, t(`Cuenta ${$(falta)} que todavía no te entraron.`, `Conta ${$(falta)} que ainda não entraram.`)]
    : r.hoyQueda >= 0 ? [t("Hoy podés gastar", "Hoje você pode gastar"), r.hoyQueda, FRASE[r.estado]]
    : r.diasQuedan > 1 ? [t("Desde mañana, por día", "A partir de amanhã, por dia"), r.desdeManana, t("Lo de hoy ya lo usaste. Con esto llegás a fin de mes.", "O de hoje você já usou. Com isso você chega ao fim do mês.")]
    : [t("Te queda del mes", "Resta do mês"), r.queda, t("Último día. Lo que no gastes, guardalo.", "Último dia. O que não gastar, guarde.")];
  const sin = r.estado === "sin", usado = r.presupuesto > 0 ? r.gastado / r.presupuesto : 0;
  const hora = new Date().getHours(), saludo = hora < 5 || hora >= 20 ? t("Buenas noches", "Boa noite") : hora < 13 ? t("Buen día", "Bom dia") : t("Buenas tardes", "Boa tarde");
  const deuda = e.deudas.some((d) => d.saldo > 0);
  const atajos = [[ArrowDownToLine, t("Me entró", "Recebi"), () => abrirMov({ tipo: "i", cat: "sueldo" })], [CircleCheckBig, deuda ? t("Pagar cuota", "Pagar parcela") : t("Deudas", "Dívidas"), () => ir("plan-deudas")], [PiggyBank, t("Ahorrar", "Poupar"), () => ir("plan-metas")], [Calculator, t("Simular", "Simular"), () => ir("plan-simular")]];
  return (
    <>
      <section className={"heroe " + r.estado}>
        <div className="ancho">
          <Tablero usado={sin ? 0 : usado} dia={sin ? null : r.dia / r.dias} fuego={sin ? 0.55 : r.queda < 0 ? 1 : Math.max(0.16, Math.min(1, (r.ritmo - 0.6) / 0.5))} monedas={sin ? 0.6 : Math.max(0, 1 - usado)}
            etiqueta={sin ? "" : t(`Usaste ${Math.round(usado * 100)}% de lo que podés gastar este mes y va ${Math.round((r.dia / r.dias) * 100)}% del mes.`, `Você usou ${Math.round(usado * 100)}% do que pode gastar neste mês e já passou ${Math.round((r.dia / r.dias) * 100)}% do mês.`)} />
          <div className="heroe-txt">
            <p className="saludo">{saludo}{e.nombre ? ", " + e.nombre.split(" ")[0] : ""}</p>
            {sin ? <><h1>{t("Descubrí cuánto podés gastar hoy", "Descubra quanto você pode gastar hoje")}</h1><PedirIngreso /></> : <>
              <p className="sube">{H[0]}</p>
              <h1 className="cifra">{$(H[1])}</h1>
              <p className="frase">{H[2]}</p>
              <button className="btn" onClick={() => abrirMov()}><Plus size={20} />{t("Anotar gasto", "Registrar gasto")}</button>
            </>}
          </div>
        </div>
      </section>

      <div className="ancho cuerpo panelgrid">
        {!sin && !mano && <Cuadrar falta={falta} />}
        {!sin && falta > 0 && <Caja falta={falta} mano={mano} />}
        {!sin && <section className="panel mes">
          <p><b>{Math.round(usado * 100)}%</b> {t("de tu mes usado, y va el", "do seu mês usado, e já passou")} <b>{Math.round((r.dia / r.dias) * 100)}%</b> {t("de", "de")} {nombreMes(hoy, e.lang)}</p>
          <dl>
            <div><dt>{falta > 0 ? t("Queda del plan", "Resta do plano") : t("Te queda", "Resta")}</dt><dd>{$(r.queda)}</dd></div>
            <div><dt>{t("Tu ahorro", "Poupança")}</dt><dd>{$(r.apartar)}</dd></div>
            <div><dt>{t("Días", "Dias")}</dt><dd>{r.diasQuedan}</dd></div>
            {r.aparte > 0 && <div><dt>{t("Entró aparte", "Entrou à parte")}</dt><dd>+{$(r.aparte)}</dd></div>}
          </dl>
        </section>}
        <div className="atajos">{atajos.map(([I, l, f]) => <button key={l} onClick={f}><span><I size={24} strokeWidth={1.8} /></span>{l}</button>)}</div>

        {Number(hoy.slice(8)) <= 10 && cierre(e, movs, previo, hoy).vale && <button className="panel todo aviso-cierre" onClick={() => setCie(true)}><span className="icat"><CalendarCheck size={22} /></span><span><b>{t(`Ya está tu cierre de ${nombreMes(previo, e.lang)}`, `Já saiu seu fechamento de ${nombreMes(previo, e.lang)}`)}</b><small>{t("Cómo te fue y qué cambió", "Como foi e o que mudou")}</small></span></button>}
        {prox.length > 0 && <section className="panel todo"><div className="entre"><h2>{t("Pagos que vencen", "Pagamentos que vencem")}</h2><button className="enlace" onClick={() => ir("plan-fijos")}>{t("Ver todos", "Ver todos")}</button></div><ListaPagos lista={prox} /></section>}
        {!EN_ARTIFACT && !demo && !cuenta && !sinCta && (e.diasGasto || []).length >= 2 && <section className="panel todo"><h2>{t("Que no se pierda lo que anotaste", "Não perca o que você anotou")}</h2><p>{t(`Con una cuenta gratis tenés tus datos en cualquier teléfono, y probás Pro ${PRO.regalo} días.`, `Com uma conta grátis você tem seus dados em qualquer celular e testa o Pro por ${PRO.regalo} dias.`)}</p><button className="btn" onClick={abrirCuenta}><CloudUpload size={20} />{t("Crear mi cuenta", "Criar minha conta")}</button> <button className="enlace" onClick={() => { setSinCta(true); try { localStorage.setItem("hendy_sin_cuenta", "1"); } catch { /* sin acceso */ } }}>{t("Ahora no", "Agora não")}</button></section>}
        {ins.length > 0 && <section className="todo"><h2>{t("Lo que Tataí ve en tus números", "O que o Tataí vê nos seus números")}</h2><ul className="avisos">{ins.map((a) => <li key={a.txt} className={a.tono}>{a.tono === "mal" ? <TriangleAlert size={20} /> : a.tono === "ojo" ? <Eye size={20} /> : <ThumbsUp size={20} />}<span>{a.txt}</span></li>)}</ul>{mal && <button className="btn" onClick={pedirPlan}>{t("Armar plan de recorte", "Montar plano de corte")}</button>}</section>}

        {r.presupuesto > 0 && r.gastos.length > 0 && <section className="panel"><h2>{r.proyeccion > r.presupuesto ? t("A este ritmo, el mes no cierra", "Nesse ritmo, o mês não fecha") : t("A este ritmo, el mes cierra", "Nesse ritmo, o mês fecha")}</h2><Curva r={r} /></section>}

        <section className="panel">
          <h2>{t("Tu Score", "Seu Score")}</h2>
          <div className="score"><Anillo n={p.total}><strong>{p.total}</strong><small>/100</small></Anillo>
            <div><p className="niv">{nv[e.lang]}</p>{p.partes.map((x) => <div className="parte" key={x.id}><span>{PARTES[x.id][e.lang === "pt" ? 1 : 0]}</span><span>{x.pts}/{x.max}</span><Barra pct={x.f * 100} /></div>)}</div></div>
          <button className="enlace" onClick={() => ir(TIPS[floja.id][1])}>{t("Para subir: ", "Para subir: ")}{TIPS[floja.id][0]}</button>
          {p.partes.some((x) => !x.real) && <small className="nota">{t("Donde faltan tus datos usamos lo que respondiste en el diagnóstico.", "Onde faltam seus dados usamos o que você respondeu no diagnóstico.")}</small>}
        </section>

        <section className="panel todo">
          <h2>{t("Tu paso de hoy", "Seu passo de hoje")}</h2>
          <button className={"fila accion" + (mision.hecha ? " hecha" : "")} onClick={mision.hecha ? undefined : mision.abrir}><span className="icat">{mision.hecha ? <Check size={20} /> : <Flame size={20} />}</span><span><b>{mision.txt}</b><small>{mision.hecha ? t("Misión cumplida", "Missão cumprida") : t(`Misión del día, +${mision.xp} XP`, `Missão do dia, +${mision.xp} XP`)}</small></span></button>
          {sig && <button className="fila accion" onClick={() => ir("academia", sig.id)}><span className="icat"><GraduationCap size={20} /></span><span><b>{sig[e.lang].titulo}</b><small>{t("Tu próxima lección, 2 minutos", "Sua próxima lição, 2 minutos")}</small></span></button>}
          {!sig && !pro && deBase(e) < 21 && !sem.ganada && <button className="fila accion" onClick={() => ir("academia")}><span className="icat"><GraduationCap size={20} /></span><span><b>{t("Ganá la lección de la semana", "Ganhe a lição da semana")}</b><small>{t(`Anotaste ${Math.min(3, sem.n)} de 3 días`, `Você anotou ${Math.min(3, sem.n)} de 3 dias`)}</small></span></button>}
          {!pro && temaDe(mesDe(hoy)) && !e.elegidas?.[mesDe(hoy)] && <button className="fila accion" onClick={() => ir("academia")}><span className="icat"><Sparkles size={20} /></span><span><b>{temaDe(mesDe(hoy))[e.lang]}</b><small>{t(`Elegí tu lección gratis de ${nombreMes(hoy, e.lang)}`, `Escolha sua lição grátis de ${nombreMes(hoy, e.lang)}`)}</small></span></button>}
          {!sin && !e.fijos.length && <button className="fila accion" onClick={() => ir("plan-fijos")}><span className="icat"><CalendarClock size={20} /></span><span><b>{t("Cargá tus gastos fijos", "Cadastre seus gastos fixos")}</b><small>{t("Te avisamos antes de que venzan", "Avisamos antes do vencimento")}</small></span></button>}
          {ultimos.length > 0 && <><h3 className="mt">{t("Últimos movimientos", "Últimos movimentos")}</h3>{ultimos.map((m) => <button key={m.id} className="fila" onClick={() => abrirMov(m)}><IconoCat id={m.cat} /><span><b>{m.nota || cat(m.cat)[e.lang]}</b><small>{diaRelativo(m.fecha, e.lang, hoy)}</small></span><strong>{m.tipo === "i" ? "+" : ""}{$(m.monto)}</strong></button>)}</>}
        </section>
      </div>
      {cie && <Cierre mes={previo} onCerrar={() => setCie(false)} />}
    </>
  );
}
