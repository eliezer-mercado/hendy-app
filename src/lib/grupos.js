// Pilotos con organizaciones: lo que comparten la pantalla de la persona, la del dueño y el informe.
export const AVISO = 1; // Versión del texto que acepta la persona. Si el texto cambia, subir el número.
export const MINIMO = 10;
export const SECCIONES = ["inicio", "gastos", "plan", "academia", "coach"];
export const esDeGrupo = (s) => /^TAT[A-Z0-9]{10}$/.test(limpiar(s));
export const limpiar = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

// Precio de Claude Sonnet 5.5, en dólares por millón de tokens (diciembre de 2026). Si cambia el modelo en api/chat.js, revisar.
export const PRECIO_IA = { entrada: 2, salida: 10 };
export const costoIA = (entrada, salida) => (entrada * PRECIO_IA.entrada + salida * PRECIO_IA.salida) / 1e6;

const NOMBRES = { inicio: "Inicio", gastos: "Gastos", plan: "Plan (presupuesto, metas y pagos)", academia: "Academia (lecciones)", coach: "Coach" };
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const mesLargo = (m) => MESES[Number(m.slice(5)) - 1] + " de " + m.slice(0, 4);
const corta = (f) => Number(f.slice(8)) + "/" + Number(f.slice(5, 7));
const de = (n, total) => (n == null ? "menos de " + MINIMO : total ? `${n} (${Math.round((n / total) * 100)}%)` : String(n));

// Los renglones del informe. La base ya manda vacío todo número menor a 10; acá solo se le pone palabras.
export function renglones(i) {
  if (i.pocos) return [];
  const sigue = (d, x) => [`Siguen a los ${d} días`, x.de == null ? "todavía no hay " + MINIMO + " personas con " + d + " días" : x.n == null ? `menos de ${MINIMO} de ${x.de}` : `${x.n} de ${x.de} (${Math.round((x.n / x.de) * 100)}%)`];
  return [
    ["Resumen", [["Personas registradas", String(i.registrados)], ["Hicieron el diagnóstico", de(i.diagnosticos, i.registrados)], ["Usaron la app en el mes", de(i.activos, i.registrados)], sigue(30, i.dia30), sigue(60, i.dia60)]],
    ["Activos por semana", i.semanas.map((s) => ["Semana del " + corta(s.lunes) + (s.en_curso ? ", en curso" : ""), de(s.n, i.registrados)])],
    ["Qué secciones usaron", SECCIONES.map((s) => [NOMBRES[s], de(i.secciones[s], i.registrados)])],
  ];
}
export const NOTA = `Solo se informan totales. Todo número menor a ${MINIMO} se muestra como «menos de ${MINIMO}», para que no se pueda reconocer a nadie. Este informe no incluye nombres, montos, deudas ni conversaciones, y esos datos no se entregan aunque se pidan.`;
export const COMO = "«Activa» es quien abrió la app al menos un día de esa semana. «Sigue a los 30 días» es quien la abrió entre el día 24 y el 30 desde que se unió; a los 60, entre el 54 y el 60. El piloto dura 60 días por persona y después no se mide más.";
export const FIRMA = "Lic. Eliezer Mercado, fundador y creador de Tataí";
export function informeTexto(i) {
  const cab = [`Informe de Tataí: ${i.nombre}`, `Mes: ${mesLargo(i.mes)}${i.parcial ? `, datos hasta el ${corta(i.corte)}` : ""}`];
  if (i.pocos) return [...cab, "", `Todavía hay menos de ${MINIMO} personas registradas, así que no se muestran datos.`, "", FIRMA].join("\n");
  return [...cab, ...renglones(i).flatMap(([t, l]) => ["", t.toUpperCase(), ...(l.length ? l.map(([a, b]) => `${a}: ${b}`) : ["Todavía no hay semanas para mostrar."])]), "", COMO, "", NOTA, "", FIRMA].join("\n");
}
