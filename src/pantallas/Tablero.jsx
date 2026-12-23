// Velocímetro del mes: el arco es lo gastado, la marca blanca es el día de hoy y la llama vive en el centro.
import Llama from "../Fuego.jsx";
const punto = (f, r) => { const a = ((-210 + 240 * f) * Math.PI) / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };
const arco = (a, b, r) => { const [x, y] = punto(a, r), [u, v] = punto(b, r); return `M${x.toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 ${(b - a) * 240 > 180 ? 1 : 0} 1 ${u.toFixed(2)} ${v.toFixed(2)}`; };
export default function Tablero({ usado = 0, dia = null, fuego, monedas, etiqueta }) {
  const u = Math.min(1, Math.max(0.004, usado)), [a, b] = dia === null ? [] : [punto(dia, 41.5), punto(dia, 49)];
  return <div className="tablero" role="img" aria-label={etiqueta}>
    <svg viewBox="0 0 100 78" aria-hidden="true"><defs><linearGradient id="gArco"><stop stopColor="#ffb648" /><stop offset=".5" stopColor="#ff5533" /><stop offset="1" stopColor="#d3200f" /></linearGradient></defs>
      <path d={arco(0, 1, 45.5)} className="riel" />
      <path d={arco(0, 1, 45.5)} className="valor" pathLength="100" strokeDasharray={`${u * 100} 200`} stroke="url(#gArco)" />
      <path d={arco(0, 1, 38.5)} className="puntos" pathLength="120" strokeDasharray=".6 4.4" />
      {a && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="aguja" />}
    </svg>
    <Llama fuego={fuego} monedas={monedas} />
  </div>;
}
export function Anillo({ n, max = 100, children }) {
  return <div className="anillo"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" /><circle cx="50" cy="50" r="43" className="v" pathLength="100" strokeDasharray={`${(n / max) * 100} 200`} /></svg><div>{children}</div></div>;
}
