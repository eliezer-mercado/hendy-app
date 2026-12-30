import { EN_ARTIFACT } from "../ctx.js";
export async function bajar(nombre, data, tipo) {
  if (EN_ARTIFACT) { const d = await window.claude?.use?.("downloads"); if (!d) throw new Error("sin descargas"); return d.save({ filename: nombre, data }); }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: tipo })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
// El iPhone abre el archivo solo, en Calendario. Android únicamente lo descarga: ahí se usa enlaceGoogle.
export const esApple = () => /iPhone|iPad|Macintosh/.test(navigator.userAgent);
const txt = (s) => String(s).replace(/([\\;,])/g, "\\$1").replace(/\n/g, " ");
// eventos: { id, titulo, dia ("AAAA-MM-DD"), hora ("HH:MM"), regla, aviso }
export const calendario = (eventos) => ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Tataí//ES", ...eventos.flatMap((v) => ["BEGIN:VEVENT", "UID:" + v.id + "@hendy.lat", "DTSTAMP:20260101T000000Z", "DTSTART:" + v.dia.replace(/-/g, "") + "T" + v.hora.replace(":", "") + "00", "DURATION:PT5M", "RRULE:" + v.regla, "SUMMARY:" + txt(v.titulo), "URL:https://hendy.lat", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + txt(v.titulo), "TRIGGER:" + (v.aviso || "PT0M"), "END:VALARM", "END:VEVENT"]), "END:VCALENDAR"].join("\r\n");
// Abre Google Calendar con el evento ya escrito: solo falta tocar Guardar.
export const enlaceGoogle = ({ titulo, dia, hora, regla }) => {
  const d = dia.replace(/-/g, "") + "T", [h, m] = hora.split(":").map(Number), fin = Math.min(h * 60 + m + 5, 1439), dos = (n) => String(n).padStart(2, "0");
  return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: titulo, details: "https://hendy.lat", dates: `${d}${hora.replace(":", "")}00/${d}${dos(Math.floor(fin / 60))}${dos(fin % 60)}00`, ctz: Intl.DateTimeFormat().resolvedOptions().timeZone, recur: "RRULE:" + regla }).toString().replace(/\+/g, "%20");
};
// Del 29 al 31, en los meses más cortos cae el último día.
export const reglaMensual = (dia) => (dia <= 28 ? "FREQ=MONTHLY;BYMONTHDAY=" + dia : "FREQ=MONTHLY;BYMONTHDAY=" + Array.from({ length: dia - 27 }, (_, i) => 28 + i).join(",") + ";BYSETPOS=-1");
