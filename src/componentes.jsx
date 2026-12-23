import { useEffect, useId, useRef, useState } from "react";
import { X, Utensils, House, Plug, Bus, HeartPulse, GraduationCap, CreditCard, Users, PartyPopper, Shapes, Wallet, Store, HandCoins, Coins } from "lucide-react";
import { alEscribir, leer, numero, MONEDAS } from "./lib/dinero.js";
import { useHendy } from "./ctx.js";

const ICONOS = { comida: Utensils, casa: House, servicios: Plug, transporte: Bus, salud: HeartPulse, educacion: GraduationCap, deudas: CreditCard, familia: Users, salidas: PartyPopper, otros: Shapes, sueldo: Wallet, negocio: Store, extra: HandCoins, otro_i: Coins };
export function IconoCat({ id, size = 20 }) { const I = ICONOS[id] || Shapes; return <span className="icat" aria-hidden="true"><I size={size} strokeWidth={1.9} /></span>; }

// Campo de número que entiende miles y decimales mientras se escribe.
export function Numero({ valor, onCambio, dec, moneda, etiqueta, ayuda, sufijo, grande, id, autoFocus, placeholder }) {
  const { e } = useHendy();
  const auto = useId();
  const m = moneda === true ? MONEDAS[e.moneda] : MONEDAS[moneda];
  const d = dec ?? (m ? m.dec : 0);
  const [txt, setTxt] = useState(valor ? numero(valor, d) : "");
  const ultimo = useRef(valor);
  useEffect(() => { if (valor !== ultimo.current) { ultimo.current = valor; setTxt(valor ? numero(valor, d) : ""); } }, [valor, d]);
  return (
    <label className={"campo" + (grande ? " grande" : "")} htmlFor={id || auto}>
      {etiqueta && <span className="et">{etiqueta}</span>}
      <span className="caja">
        {m && <b>{m.simbolo}</b>}
        <input id={id || auto} inputMode={d ? "decimal" : "numeric"} autoComplete="off" autoFocus={autoFocus} value={txt} placeholder={placeholder || "0"}
          onChange={(ev) => { const t = alEscribir(ev.target.value, d); setTxt(t); const n = leer(t, d); ultimo.current = n; onCambio(n); }} />
        {sufijo && <b>{sufijo}</b>}
      </span>
      {ayuda && <small>{ayuda}</small>}
    </label>
  );
}

export function Texto({ etiqueta, valor, onCambio, ayuda, ...r }) {
  const auto = useId();
  return <label className="campo" htmlFor={r.id || auto}>{etiqueta && <span className="et">{etiqueta}</span>}<span className="caja"><input id={r.id || auto} value={valor} onChange={(ev) => onCambio(ev.target.value)} {...r} /></span>{ayuda && <small>{ayuda}</small>}</label>;
}

export function Hoja({ titulo, onCerrar, children }) {
  const { t } = useHendy();
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (!d.open) d.showModal(); }, []);
  return (
    <dialog ref={ref} className="hoja" aria-label={titulo} onCancel={(ev) => { ev.preventDefault(); onCerrar(); }} onClick={(ev) => ev.target === ref.current && onCerrar()}>
      <div className="hoja-in">
        <header><h2>{titulo}</h2><button className="redondo" onClick={onCerrar} aria-label={t("Cerrar", "Fechar")}><X size={20} /></button></header>
        {children}
      </div>
    </dialog>
  );
}

export function Barra({ pct, tono }) { return <div className="barra" aria-hidden="true"><i className={tono || ""} style={{ width: Math.min(100, Math.max(0, pct)) + "%" }} /></div>; }

export function Segmentos({ opciones, valor, onCambio, etiqueta }) {
  return <div className="seg" role="group" aria-label={etiqueta}>{opciones.map(([v, l]) => <button type="button" key={v} aria-pressed={v === valor} onClick={() => onCambio(v)}>{l}</button>)}</div>;
}

export function Vacio({ titulo, texto, children }) { return <div className="vacio"><h3>{titulo}</h3><p>{texto}</p>{children}</div>; }

// La llama vive sobre tus monedas: crece cuando gastás más rápido que tu presupuesto. Las monedas son lo que te queda.
export function LlamaPlana({ fuego = 0.5, monedas = 0.6, className = "" }) {
  const n = Math.max(1, Math.round(monedas * 9));
  const pilas = [[150, n], [92, Math.max(1, Math.round(n * 0.66))], [208, Math.max(1, Math.round(n * 0.45))]];
  const tope = 300 - n * 13;
  const s = 0.28 + Math.min(1, fuego) * 0.72;
  return (
    <svg className={"llama " + className} viewBox="0 0 300 330" aria-hidden="true">
      <ellipse cx="150" cy="313" rx="128" ry="11" fill="#000" opacity=".22" />
      <g transform={`translate(150 ${tope + 8}) scale(${s * (tope / 300) + 0.12})`}>
        <g className="f1"><path fill="#FF6A2B" d="M0 0C-62 0-92-42-88-92c3-40 30-58 34-98 22 14 30 34 30 54 22-28 26-72 6-112 66 24 116 88 110 158C88-34 56 0 0 0Z" /></g>
        <g className="f2"><path fill="#FFA531" d="M2-4c-42 0-62-28-58-62 3-26 22-38 26-66 16 10 20 24 20 38 14-18 18-44 8-70 42 20 66 58 62 100C56-26 38-4 2-4Z" /></g>
        <g className="f3"><path fill="#FFE08A" d="M4-8c-24 0-36-16-33-37 3-19 19-28 23-50 26 16 44 36 42 57C34-19 22-8 4-8Z" /></g>
      </g>
      {pilas.slice(1).concat([pilas[0]]).map(([x, k]) => <g key={x}>{Array.from({ length: k }, (_, i) => { const y = 300 - i * 13; return <g key={i}><path d={`M${x - 42} ${y - 6}v9c0 6 19 11 42 11s42-5 42-11v-9Z`} fill="#C9861B" /><path d={`M${x + 12} ${y + 13}c17-1 30-5 30-10v-9H${x + 12}Z`} fill="#9C6210" /><ellipse cx={x} cy={y - 6} rx="42" ry="11" fill="#F4BE45" /><ellipse cx={x} cy={y - 6} rx="30" ry="7" fill="none" stroke="#C9861B" strokeWidth="2" /></g>; })}</g>)}
    </svg>
  );
}

export function Marca({ size = 28 }) {
  const id = useId();
  return <svg className="marca" width={size} height={size * 1.12} viewBox="-94 -262 206 266" aria-hidden="true"><defs><linearGradient id={id + "a"} x1="0" y1="1" x2=".35" y2="0"><stop stopColor="#ff8a2b" /><stop offset=".55" stopColor="#ff4a22" /><stop offset="1" stopColor="#d3200f" /></linearGradient><linearGradient id={id + "b"} x1="0" y1="1" x2=".2" y2="0"><stop stopColor="#fff0b0" /><stop offset="1" stopColor="#ff9a2e" /></linearGradient></defs><path fill={`url(#${id}a)`} d="M0 0C-62 0-92-42-88-92c3-40 30-58 34-98 22 14 30 34 30 54 22-28 26-72 6-112 66 24 116 88 110 158C88-34 56 0 0 0Z" /><path className="nucleo" fill={`url(#${id}b)`} d="M4-6c-34 0-52-21-48-50 3-24 24-38 32-70 34 22 62 50 58 80C42-20 30-6 4-6Z" /></svg>;
}
