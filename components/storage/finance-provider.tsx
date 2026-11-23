"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { backupFilename } from "@/lib/formatters";
import { STORAGE_KEY, type FinanceData } from "@/lib/storage/finance-data";
import { FinanceStorage } from "@/lib/storage/finance-storage";

type FinanceContextValue = {
  data: FinanceData | null;
  ready: boolean;
  resetVersion: number;
  error: string | null;
  save: (next: FinanceData) => void;
  exportBackup: () => void;
  importBackup: (text: string) => void;
  deleteAll: () => void;
};
const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [storage] = useState(() => new FinanceStorage(() => window.localStorage));
  const [data, setData] = useState<FinanceData | null>(null);
  const [resetVersion, setResetVersion] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function load() {
      try { setData(storage.load()); setError(null); }
      catch (error) { setData(null); setError((error as Error).message); }
      setReady(true);
    }
    load();
    const onStorage = (event: StorageEvent) => { if (event.key === STORAGE_KEY || event.key === null) { load(); if (event.newValue === null) setResetVersion(v => v + 1); } };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", load);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", load);
    };
  }, [storage]);

  function apply(action: () => FinanceData) {
    const next = action(); // A failed write never replaces the displayed data.
    setData(next);
    setError(null);
  }
  function exportBackup() {
    const blob = new Blob([storage.backup()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = backupFilename();
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <FinanceContext.Provider value={{ data, ready, resetVersion, error, save: next => apply(() => storage.save(next, false, data ?? undefined)), exportBackup,
      importBackup: text => { apply(() => storage.restore(text)); setResetVersion(v => v + 1); }, deleteAll: () => { apply(() => storage.deleteAll()); setResetVersion(v => v + 1); } }}>
      {children}
      {error && <div className="storage-notice is-error" role="alert">{error}</div>}
    </FinanceContext.Provider>
  );
}
export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw Error("useFinance must be used within FinanceProvider");
  return context;
}
