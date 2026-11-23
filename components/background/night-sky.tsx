import type { ReactNode } from "react";
import styles from "./night-background.module.css";
export function NightSky({ children, idPrefix = "night-sky" }: { children?: ReactNode; idPrefix?: string }) {
  const saturnId = `${idPrefix}-saturn`;
  const beamId = `${idPrefix}-beam`;
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.stars} />
      <div className={styles.moon} />
      <div className={styles["moon-clouds"]}>
        <span className={`${styles["moon-cloud"]} ${styles.back}`} />
        <span className={`${styles["moon-cloud"]} ${styles.front}`} />
      </div>
<div className={styles["space-decor"]} aria-hidden="true">
    <svg className={styles["space-saturn"]} viewBox="0 0 240 160"><defs><linearGradient id={saturnId} x2=".8" y2="1"><stop stopColor="#ead0ad"/><stop offset=".5" stopColor="#a58cbb"/><stop offset="1" stopColor="#544573"/></linearGradient></defs><g transform="rotate(-24 120 80)"><ellipse cx="120" cy="80" rx="109" ry="28" fill="none" stroke="#c7b3df" strokeWidth="9" opacity=".3"/><circle cx="120" cy="80" r="48" fill={`url(#${saturnId})`}/><path d="M11 80a109 28 0 0 0 218 0" fill="none" stroke="#dbc5e6" strokeWidth="8" opacity=".7"/></g></svg>
    <svg className={styles["space-ufo"]} viewBox="0 0 180 160"><defs><linearGradient id={beamId} x2="0" y2="1"><stop stopColor="#a6e6e0" stopOpacity=".15"/><stop offset="1" stopColor="#a6e6e0" stopOpacity="0"/></linearGradient></defs><path d="m68 75-25 80h94l-25-80" fill={`url(#${beamId})`}/><path d="M62 59c0-39 56-39 56 0" fill="#8ccec8" fillOpacity=".2" stroke="#b1e6e0" strokeOpacity=".7" strokeWidth="2"/><path d="M73 48c2-8 6-12 12-14" fill="none" stroke="#d7ffff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round"/><ellipse cx="90" cy="63" rx="64" ry="16" fill="#454763" stroke="#b9b5de" strokeWidth="2"/><path d="M36 69q54 37 108 0" fill="#65607e"/><g fill="#bbefe4"><circle cx="59" cy="69" r="3"/><circle cx="90" cy="74" r="3"/><circle cx="121" cy="69" r="3"/></g></svg>
  </div>
      {children}
    </div>
  );
}
