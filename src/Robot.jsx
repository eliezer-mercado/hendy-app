// El robot de Hendy. Dibujado en vectores para que se mueva y se vea nítido en cualquier tamaño.
// animo: "hola" saluda, "calma" espera, "piensa" mientras responde la IA, "feliz" festeja, "uy" cuando algo falla.
import { useId } from "react";
import { llamaQuieta } from "./Fuego.jsx";

const CARA = {
  hola: ["M62 74q9-13 18 0M120 74q9-13 18 0", "M88 90q12 11 24 0"],
  calma: ["M71 66v11M129 66v11", "M89 90q11 9 22 0"],
  piensa: ["M75 62v11M133 62v11", "M94 92h13"],
  feliz: ["M60 76q11-16 22 0M118 76q11-16 22 0", "M84 87q16 19 32 0"],
  uy: ["M63 76l15-6M137 76l-15-6", "M89 95q11-9 22 0"],
};

export default function Robot({ animo = "calma", size = 120 }) {
  const k = useId().replace(/:/g, ""), u = (x) => `url(#${k}${x})`, [ojos, boca] = CARA[animo];
  const brazo = "M0 0C10-4 20 3 21 15l1 23c0 9-6 15-13 15s-12-5-13-13L-7 14C-8 6-5 2 0 0Z";
  return <svg className={`robot ${animo}${llamaQuieta() ? " quieto" : ""}`} width={size} height={size * 1.16} viewBox="0 0 200 232" aria-hidden="true">
    <defs>
      <radialGradient id={k + "r"} cx=".36" cy=".22" r=".95"><stop stopColor="#ff6a55" /><stop offset=".32" stopColor="#e0281a" /><stop offset=".72" stopColor="#b51509" /><stop offset="1" stopColor="#6d0a04" /></radialGradient>
      <linearGradient id={k + "v"} x1=".2" y1="0" x2=".7" y2="1"><stop stopColor="#2b2625" /><stop offset=".45" stopColor="#0b0909" /><stop offset="1" stopColor="#050404" /></linearGradient>
      <linearGradient id={k + "f"} x1="0" y1="1" x2=".3" y2="0"><stop stopColor="#ffb02e" /><stop offset=".5" stopColor="#ff7a22" /><stop offset="1" stopColor="#ff4a22" /></linearGradient>
    </defs>
    <ellipse className="r-sombra" cx="100" cy="224" rx="46" ry="6" fill="#000" opacity=".45" />
    <g className="r-todo">
      <path fill={u("r")} d="M69 186h27v20c0 6-5 10-13 10s-14-4-14-10ZM104 186h27v20c0 6-6 10-14 10s-13-4-13-10Z" />
      <g transform="translate(57 136) scale(-1 1) rotate(-16)"><path fill={u("r")} d={brazo} /></g>
      <path fill={u("r")} d="M100 124c30 0 43 14 43 37 0 26-15 40-43 40s-43-14-43-40c0-23 13-37 43-37Z" />
      <g transform="translate(100 191)"><g className="r-llama"><path fill={u("f")} transform="scale(.17)" d="M0 0C-62 0-92-42-88-92c3-40 30-58 34-98 22 14 30 34 30 54 22-28 26-72 6-112 66 24 116 88 110 158C88-34 56 0 0 0Z" /><path fill="#ffe7a3" transform="scale(.17)" d="M4-6c-34 0-52-21-48-50 3-24 24-38 32-70 34 22 62 50 58 80C42-20 30-6 4-6Z" /></g></g>
      <g transform="translate(143 136)"><g className="r-brazo"><path fill={u("r")} d={brazo} /></g></g>
      <g className="r-cabeza">
        <rect x="16" y="58" width="22" height="42" rx="11" fill={u("r")} /><rect x="162" y="58" width="22" height="42" rx="11" fill={u("r")} />
        <path fill={u("r")} d="M100 14c50 0 76 24 76 63s-26 57-76 57-76-18-76-57 26-63 76-63Z" />
        <path fill={u("v")} d="M100 38c40 0 60 13 60 41s-20 38-60 38-60-10-60-38 20-41 60-41Z" />
        <path fill="#fff" opacity=".1" d="M54 62c6-11 20-17 42-18-16 7-30 18-36 36-7-3-9-10-6-18Z" />
        <path fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="5" strokeLinecap="round" d="M56 30c9-5 19-8 30-9" />
        <g fill="none" stroke="#ff4a33" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path className="r-ojos" d={ojos} /><path d={boca} /></g>
      </g>
    </g>
    {animo === "piensa" && <g className="r-puntos" fill="#ffb02e"><circle cx="150" cy="12" r="5" /><circle cx="166" cy="12" r="5" /><circle cx="182" cy="12" r="5" /></g>}
  </svg>;
}
