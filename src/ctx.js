import { createContext, useContext } from "react";
export const Ctx = createContext(null);
export const useHendy = () => useContext(Ctx);
export const EN_ARTIFACT = import.meta.env.VITE_ARTIFACT === "1";
export const PRO = { whatsapp: "595971653879", precio: "15.000", anual: "150.000", ahorroAnual: "30.000", coach: 100, coachGratis: 5, leccionesGratis: 5, regalo: 7, coachRegalo: 15 };
