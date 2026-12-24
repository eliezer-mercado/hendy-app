// Cuenta opcional: entrar con un código al correo y tener los mismos datos en todos los dispositivos.
import { CLAVE_PUBLICA, NUBE } from "./nube-config.js";
import { canon, claveDe, paraNube, unir3, vacio } from "./estado.js";

const K = () => claveDe("hendy_sesion"), B = () => claveDe("hendy_base");
const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const poner = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { /* sin espacio */ } };
export const sesion = () => leer(K());
const fallo = (codigo) => Object.assign(new Error(codigo), { codigo });

async function pedir(ruta, cuerpo, token) {
  let r;
  try { r = await fetch(NUBE + ruta, { method: "POST", headers: { "Content-Type": "application/json", apikey: CLAVE_PUBLICA, ...(token ? { Authorization: "Bearer " + token } : {}) }, body: JSON.stringify(cuerpo || {}) }); } catch { throw fallo("sin_conexion"); }
  const d = await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(fallo(r.status === 429 ? "espera" : r.status >= 500 ? "servicio" : "rechazado"), { estado: r.status, detalle: d && (d.error_code || d.code || d.msg) });
  return d;
}

const guardarSesion = (d, antes = {}) => { const s = { ...antes, id: d.user.id, correo: d.user.email, acceso: d.access_token, refresco: d.refresh_token, hasta: Date.now() + (d.expires_in || 3600) * 1000 }; poner(K(), s); return s; };
export const pedirCodigo = (correo) => pedir("/auth/v1/otp", { email: correo, create_user: true });

export async function entrar(correo, codigo, local) {
  const d = await pedir("/auth/v1/verify", { type: "email", email: correo, token: codigo });
  const previa = leer(B()), otra = previa && previa.id !== d.user.id && local.e.nombre;
  // Los datos de este perfil ya son de otra cuenta: no se mezclan.
  if (otra) { pedir("/auth/v1/logout?scope=local", {}, d.access_token).catch(() => {}); throw fallo("otra_cuenta"); }
  if (previa && previa.id !== d.user.id) poner(B(), null);
  return guardarSesion(d);
}

// Un solo pedido de renovación a la vez, aunque haya varias pestañas abiertas.
export async function acceso() {
  const s = sesion(); if (!s?.refresco) return null;
  if (s.hasta - Date.now() > 60000) return s.acceso;
  const renovar = async () => {
    const x = sesion(); if (!x?.refresco) return null;
    if (x.hasta - Date.now() > 60000) return x.acceso;
    try { return guardarSesion(await pedir("/auth/v1/token?grant_type=refresh_token", { refresh_token: x.refresco }), x).acceso; }
    catch (e) { if (e.codigo === "rechazado" && e.estado < 500) { poner(K(), null); throw fallo("sesion_vencida"); } throw e; }
  };
  return globalThis.navigator?.locks ? navigator.locks.request(K(), renovar) : renovar();
}

export async function rpc(nombre, datos) {
  const t = await acceso(); if (!t) throw fallo("sin_sesion");
  return pedir("/rest/v1/rpc/" + nombre, datos, t);
}
export async function salir() { const s = sesion(); poner(K(), null); if (s) await pedir("/auth/v1/logout?scope=local", {}, s.acceso).catch(() => {}); }
export async function borrarCuenta() { await rpc("borrar_cuenta"); poner(K(), null); poner(B(), null); }
export const recordarCuenta = (c) => { const s = sesion(); if (s) poner(K(), { ...s, cuenta: c }); };

const sello = (d) => { let h = 5381; const s = canon(d); for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return s.length + ":" + h; };

// Baja lo nuevo, lo une con lo de este teléfono y sube el resultado. `poner(fn)` cambia el estado de la app.
let cola = Promise.resolve();
export const sincronizar = (leerLocal, cambiar, bajar = true) => (cola = cola.catch(() => {}).then(() => pasada(leerLocal, cambiar, bajar)));
async function pasada(leerLocal, cambiar, bajar) {
  const s = sesion(); if (!s) throw fallo("sin_sesion");
  let b = leer(B()); if (!b || b.id !== s.id) b = null;
  let local = leerLocal();
  const recibir = (r) => {
    const e0 = b && b.e, remoto = { e: { ...vacio(), ...r.d.e }, movs: r.d.movs || [] };
    if (!b && local.e.nombre && remoto.e.nombre && local.e.moneda !== remoto.e.moneda) throw Object.assign(fallo("otra_moneda"), { moneda: remoto.e.moneda });
    cambiar((x) => unir3(e0, x, remoto)); local = unir3(e0, local, remoto);
    b = { id: s.id, version: r.version, e: paraNube(remoto).e }; poner(B(), b);
    if (canon(paraNube(local)) === canon(paraNube(remoto))) { b.subido = sello(paraNube(local)); poner(B(), b); }
  };
  if (bajar || !b) { const r = await rpc("traer_datos"); if (r && r.version !== b?.version) recibir(r); }
  for (let i = 0; i < 4; i++) {
    const d = paraNube(local); if (!d.e.ts || (!b && !d.e.nombre)) return false;
    if (b?.subido === sello(d)) return true;
    const r = await rpc("guardar_datos", { p_d: d, p_version: b?.version || 0 });
    if (r.ok) { b = { id: s.id, version: r.version, e: d.e, subido: sello(d) }; poner(B(), b); return true; }
    recibir(r.actual);
  }
  throw fallo("ocupado");
}
