"use client";
import { useSyncExternalStore } from "react";
import { Input } from "@/components/ui/input";
import { getTheme, serverTheme, setTheme, subscribeTheme } from "@/lib/theme";
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, serverTheme);
  return <label className="theme-toggle" title={theme === "dark" ? "تغییر به حالت روز" : "تغییر به حالت شب"}>
    <Input className="theme-switch-input" type="checkbox" role="switch" aria-label="حالت روز" checked={theme === "light"}
      onChange={event => setTheme(event.target.checked ? "light" : "dark")} />
    <span className="theme-switch-track" aria-hidden="true">
      <span className="theme-switch-thumb" />
      <svg className="theme-switch-moon" viewBox="0 0 24 24"><path d="M20.5 13.5A8.5 8.5 0 0 1 10.5 3.5a8.5 8.5 0 1 0 10 10Z"/></svg>
      <svg className="theme-switch-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
    </span>
  </label>;
}
