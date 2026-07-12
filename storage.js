/*
 * Persistencia de escenarios con localStorage del navegador.
 * Reemplaza el API window.storage que solo existe dentro del entorno de artefactos de Claude.
 * Mantiene la MISMA forma de respuesta que usa App.jsx (res.keys, r.value), por lo que
 * el componente funciona igual en producción.
 *
 * Cuando quieras cuentas reales + sincronización en la nube, sustituye este archivo por
 * llamadas a tu backend (por ejemplo Supabase) sin tocar App.jsx.
 */
export const storage = {
  async list(prefix = "") {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith(prefix));
    return { keys };
  },
  async get(key) {
    const value = localStorage.getItem(key);
    if (value === null) throw new Error("No existe la clave: " + key);
    return { key, value };
  },
  async set(key, value) {
    localStorage.setItem(key, value);
    return { key, value };
  },
  async delete(key) {
    localStorage.removeItem(key);
    return { key, deleted: true };
  },
};
