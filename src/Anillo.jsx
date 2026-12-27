// Aro de avance: gris de fondo, fuego en lo que ya está hecho y cualquier cosa en el centro.
export default function Anillo({ pct, size = 96, grosor = 9, children }) {
  const r = 50 - grosor / 2, p = Math.min(100, Math.max(0, pct));
  return <span className="avaro" style={{ width: size, height: size }}><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r={r} strokeWidth={grosor} />{p > 0 && <circle className="va" cx="50" cy="50" r={r} strokeWidth={grosor} pathLength="100" strokeDasharray={`${p} 200`} transform="rotate(-90 50 50)" />}</svg><span>{children}</span></span>;
}
