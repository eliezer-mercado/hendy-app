// La brasa: una piedra encendida, facetada, con cada parte del mes pintada en su color y su arco alrededor.
import { useMemo } from "react";
import { llamaQuieta } from "./Fuego.jsx";

export const TONOS = ["#ff5533", "#ffc24d", "#fff3ea", "#c22a17"], TONO_RESTO = "#8a827f";
const TAU = Math.PI * 2, xy = (f, r) => [50 + r * Math.sin(f * TAU), 50 - r * Math.cos(f * TAU)];
const n2 = (p) => p.map((v) => v.toFixed(2)).join(" ");
export const arco = (a, b, r) => `M${n2(xy(a, r))}A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${n2(xy(b, r))}`;

// Caras de la piedra: anillos de puntos sobre media esfera, apenas corridos para que no quede perfecta.
const CARAS = (() => {
  let s = 41; const az = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;
  const N = 14, niveles = [0.3, 0.62, 0.87, 1].map((r, k) => Array.from({ length: N }, (_, i) => {
    const a = ((i + (k % 2) / 2 + az() * 0.35) / N) * TAU, q = r * (1 + az() * (k === 3 ? 0.07 : 0.14));
    return [q * Math.sin(a), -q * Math.cos(a), Math.sqrt(Math.max(0, 1.04 - r * r)) + az() * 0.1];
  }));
  const c = [0.02, -0.03, 1.02], t = [];
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N; t.push([c, niveles[0][i], niveles[0][j]]);
    for (let k = 0; k < 3; k++) { const A = niveles[k], B = niveles[k + 1]; k % 2 ? t.push([A[i], B[i], B[j]], [A[i], B[j], A[j]]) : t.push([A[i], B[i], A[j]], [A[j], B[i], B[j]]); }
  }
  return t.map((p) => {
    const m = [0, 1, 2].map((d) => (p[0][d] + p[1][d] + p[2][d]) / 3), u = [0, 1, 2].map((d) => p[1][d] - p[0][d]), v = [0, 1, 2].map((d) => p[2][d] - p[0][d]);
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) * Math.sign(n[2] || 1); n = n.map((x) => x / l);
    const luz = Math.max(0, n[0] * -0.42 + n[1] * -0.55 + n[2] * 0.72);
    return { d: "M" + p.map((q) => [0, 1].map((d) => (50 + 33 * (m[d] + (q[d] - m[d]) * 0.93)).toFixed(2)).join(" ")).join("L") + "Z", f: (Math.atan2(m[0], -m[1]) / TAU + 1) % 1, luz: 0.3 + 0.78 * luz ** 1.25 };
  });
})();
const tenir = (hex, k) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return `rgb(${c.map((v, i) => Math.round(k <= 1 ? [86, 12, 4][i] * (1 - k) + v * k : v + (255 - v) * (k - 1) * 2)).join(",")})`; };

// partes: [{ id, pct, f (fracción exacta), color }]
export default function Brasa({ partes, activa, etiqueta }) {
  const lista = useMemo(() => { let a = 0; return partes.map((p) => { const q = { ...p, a, b: a + p.f }; a = q.b; return q; }); }, [partes]);
  const una = lista.length === 1, opaca = (p) => (activa && activa !== p.id ? 0.22 : 1);
  return <svg className={"brasa" + (llamaQuieta() ? " quieta" : "")} viewBox="-12 -8 124 116" role="img" aria-label={etiqueta}>
    <defs><radialGradient id="gBrasa"><stop stopColor="#ffd27a" /><stop offset=".6" stopColor="#ff7a22" /><stop offset="1" stopColor="#d3200f" /></radialGradient><radialGradient id="gHalo"><stop offset=".45" stopColor="#ff4a22" stopOpacity=".5" /><stop offset="1" stopColor="#ff4a22" stopOpacity="0" /></radialGradient></defs>
    <circle className="b-halo" cx="50" cy="50" r="48" fill="url(#gHalo)" />
    <circle className="b-grieta" cx="50" cy="50" r="31.5" fill="url(#gBrasa)" />
    {CARAS.map((c, i) => { const p = lista.find((q) => c.f < q.b) || lista[lista.length - 1]; return <path key={i} d={c.d} fill={tenir(p.color, c.luz)} opacity={opaca(p) === 1 ? 1 : 0.55} />; })}
    {lista.map((p) => {
      const g = una ? 0.0005 : Math.min(0.013, p.f * 0.4), m = (p.a + p.b) / 2, [x, y] = xy(m, 52);
      return <g key={p.id} opacity={opaca(p)}><path className="b-arco" d={arco(p.a + g, p.b - g, 45)} stroke={p.color} pathLength="1" />{p.f >= 0.05 && <text x={x} y={y + 2} textAnchor={una || Math.abs(x - 50) < 9 ? "middle" : x > 50 ? "start" : "end"}>{una ? "" : p.pct + "%"}</text>}</g>;
    })}
  </svg>;
}
