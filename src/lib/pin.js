// Bloqueo de pantalla de cada perfil. Vive solo en este teléfono y no cifra los datos: evita miradas, no reemplaza el bloqueo del teléfono.
import { claveDe } from "./estado.js";
const K = () => claveDe("hendy_pin");
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))), de64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export const leerPin = () => { try { return JSON.parse(localStorage.getItem(K())); } catch { return null; } };
const guardar = (p) => localStorage.setItem(K(), JSON.stringify(p));
export const quitarPin = () => { try { localStorage.removeItem(K()); } catch { /* sin acceso */ } };
async function resumir(pin, sal) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  return b64(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: sal, iterations: 150000 }, k, 256));
}
export async function ponerPin(pin) { const sal = crypto.getRandomValues(new Uint8Array(16)); guardar({ sal: b64(sal), h: await resumir(pin, sal), mal: 0, hasta: 0 }); }
// Después de 5 errores hay que esperar 30 segundos, y el doble cada vez que se repite.
export async function probarPin(pin) {
  const p = leerPin(); if (!p) return { ok: true };
  if (p.hasta > Date.now()) return { ok: false, espera: Math.ceil((p.hasta - Date.now()) / 1000) };
  if ((await resumir(pin, de64(p.sal))) === p.h) { guardar({ ...p, mal: 0, hasta: 0 }); return { ok: true }; }
  const mal = p.mal + 1, seg = mal % 5 ? 0 : Math.min(900, 30 * 2 ** (mal / 5 - 1));
  guardar({ ...p, mal, hasta: seg ? Date.now() + seg * 1000 : 0 }); return { ok: false, espera: seg };
}
// Huella o cara: la verifica el propio teléfono. Hendy nunca la ve ni la guarda.
export const hayHuella = async () => { try { return !!(await window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.()); } catch { return false; } };
const azar = () => crypto.getRandomValues(new Uint8Array(32));
export async function activarHuella(nombre) {
  const c = await navigator.credentials.create({ publicKey: { challenge: azar(), rp: { name: "Hendy" }, user: { id: crypto.getRandomValues(new Uint8Array(16)), name: nombre || "Hendy", displayName: nombre || "Hendy" }, pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "discouraged" }, timeout: 60000 } });
  guardar({ ...leerPin(), huella: b64(c.rawId) });
}
export const quitarHuella = () => { const { huella, ...p } = leerPin(); guardar(p); };
export async function probarHuella() {
  const p = leerPin();
  const r = await navigator.credentials.get({ publicKey: { challenge: azar(), allowCredentials: [{ type: "public-key", id: de64(p.huella), transports: ["internal"] }], userVerification: "required", timeout: 60000 } });
  // Bit 2 de los datos del autenticador: el teléfono verificó a la persona.
  if (!r || b64(r.rawId) !== p.huella || !(new Uint8Array(r.response.authenticatorData)[32] & 4)) throw new Error("huella");
  guardar({ ...p, mal: 0, hasta: 0 });
}
