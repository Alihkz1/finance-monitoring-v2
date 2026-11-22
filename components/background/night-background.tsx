"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./night-background.module.css";

export function NightBackground() {
  const layerRef = useRef<HTMLDivElement>(null);
  const saturnId = useId();
  const beamId = useId();

  useEffect(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const currentLayer = layerRef.current;
  if (!currentLayer) return;
  const layer: HTMLDivElement = currentLayer;
  const colors = ['#b4ceff', '#b7a0ff', '#f4b7dc', '#9ce9db', '#f4d391'];
  let timer: ReturnType<typeof setTimeout> | undefined;
  let lastColor = -1;
  function stop() {
    clearTimeout(timer);
    layer.replaceChildren();
  }
  function schedule() {
    clearTimeout(timer);
    if (document.hidden || preference.matches) return;
    timer = setTimeout(() => {
      if (document.hidden || preference.matches) return;
      const star = document.createElement('span');
      star.className = styles["shooting-star"];
      const color = (lastColor + 1 + Math.floor(Math.random() * (colors.length - 1))) % colors.length;
      lastColor = color;
      star.style.setProperty('--star-color', colors[color]);
      star.style.setProperty('--x', `${-25 + Math.random() * 100}vw`);
      star.style.setProperty('--y', `${Math.random() * 48}vh`);
      star.style.setProperty('--duration', `${1.3 + Math.random() * .6}s`);
      star.addEventListener('animationend', () => star.remove(), { once: true });
      layer.append(star);
      schedule();
    }, 2800 + Math.random() * 3200);
  }
  function sync() { stop(); schedule(); }
  document.addEventListener('visibilitychange', sync);
  preference.addEventListener('change', sync);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', sync);
  schedule();

  return () => {
    stop();
    document.removeEventListener('visibilitychange', sync);
    preference.removeEventListener('change', sync);
    window.removeEventListener('pagehide', stop);
    window.removeEventListener('pageshow', sync);
  };
  }, []);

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
      <div ref={layerRef} className={styles["shooting-stars"]} />
    </div>
  );
}
