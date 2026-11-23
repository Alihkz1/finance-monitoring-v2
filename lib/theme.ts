export type Theme = "dark" | "light";
export const THEME_KEY = "cash-ziad-theme";
const CHANGE_EVENT = "cash-ziad-theme-change";
let fallback: Theme = "dark";
let sessionOverride: Theme | null = null;
export const serverTheme = (): Theme => "dark";
export function getTheme(): Theme {
  if (sessionOverride) return sessionOverride;
  try { const saved = window.localStorage.getItem(THEME_KEY); if (saved === "light" || saved === "dark") return saved; }
  catch { /* Keep the session preference when storage is unavailable. */ }
  return fallback;
}
export function setTheme(theme: Theme) {
  fallback = theme;
  try { window.localStorage.setItem(THEME_KEY, theme); sessionOverride = null; } catch { sessionOverride = theme; }
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
export function subscribeTheme(onChange: () => void) {
  const sync = () => { document.documentElement.dataset.theme = getTheme(); onChange(); };
  const storage = (event: StorageEvent) => { if (event.key === THEME_KEY || event.key === null) { fallback = "dark"; sessionOverride = null; sync(); } };
  window.addEventListener(CHANGE_EVENT, sync);
  window.addEventListener("storage", storage);
  return () => { window.removeEventListener(CHANGE_EVENT, sync); window.removeEventListener("storage", storage); };
}
// Runs before paint to prevent a dark flash when a saved light preference exists.
export const themeInitializationScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`;
