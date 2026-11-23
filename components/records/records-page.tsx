"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { tehranToday } from "@/lib/formatters";
import type { PersianDate } from "@/lib/storage/finance-data";
import { createPortal } from "react-dom";
import { useFinance } from "@/components/storage/finance-provider";
import type { FinancialRecord, Loan } from "@/lib/storage/finance-data";
import type { RecordKind } from "@/lib/finance/record-actions";
import { BaselineForm } from "./baseline-form";
import { ExpenseForm } from "./expense-form";
import { LoanForm } from "./loan-form";
import { IncomeForm } from "./income-form";
import { RecordList } from "./record-list";

export type Notify = (message: string, failed?: boolean) => void;
function subscribeToday(update: () => void) {
  const timer = window.setInterval(update, 1000);
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => { clearInterval(timer); window.removeEventListener("hashchange", update); window.removeEventListener("popstate", update); };
}
const todaySnapshot = () => window.location.hash === "#records-lists" ? tehranToday().join("-") : "";
const serverSnapshot = () => "";
function RecordsContent() {
  const todayKey = useSyncExternalStore(subscribeToday, todaySnapshot, serverSnapshot);
  const highlightDate = todayKey ? todayKey.split("-").map(Number) as PersianDate : undefined;
  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    async function scrollToLists() {
      if (window.location.hash !== "#records-lists") return;
      try { await document.fonts.ready; } catch { /* Keep fallback font metrics. */ }
      if (cancelled) return;
      frame = requestAnimationFrame(() => { if (!cancelled) document.getElementById("records-lists")?.scrollIntoView({ block: "start", behavior: "instant" }); });
    }
    void scrollToLists();
    window.addEventListener("hashchange", scrollToLists);
    return () => { cancelled = true; cancelAnimationFrame(frame); window.removeEventListener("hashchange", scrollToLists); };
  }, []);
  const [message, setMessage] = useState<{ text: string; failed: boolean } | null>(null);
  const [editing, setEditing] = useState<Partial<Record<RecordKind, FinancialRecord | Loan>>>({});
  const [editSessions, setEditSessions] = useState<Partial<Record<RecordKind, number>>>({});
  const [baselineKey, setBaselineKey] = useState(0);
  const notify: Notify = (text, failed = false) => setMessage({ text, failed });
  function clear(kind: RecordKind) { setEditing(current => ({ ...current, [kind]: undefined })); }
  return <>
    <div className="records-forms">
      <BaselineForm key={baselineKey} notify={(text, failed) => { notify(text, failed); if (!failed) setBaselineKey(k => k + 1); }} />
      <ExpenseForm key={`${editing.expenses?.id || "new-expense"}-${editSessions.expenses || 0}`} notify={notify} edit={editing.expenses} onSaved={() => clear("expenses")} />
      <LoanForm key={`${editing.loans?.id || "new-loan"}-${editSessions.loans || 0}`} notify={notify} edit={editing.loans} onSaved={() => clear("loans")} />
      <IncomeForm key={`${editing.incomes?.id || "new-income"}-${editSessions.incomes || 0}`} notify={notify} edit={editing.incomes} onSaved={() => clear("incomes")} />
    </div>
    <div id="records-lists" className="records-lists">{(["loans", "expenses", "incomes"] as const).map(kind => <RecordList key={kind} kind={kind} highlightDate={highlightDate} notify={notify} onEdit={record => {
      setEditing(current => ({ ...current, [kind]: record }));
      setEditSessions(current => ({ ...current, [kind]: (current[kind] || 0) + 1 }));
      requestAnimationFrame(() => {
        document.getElementById(`${kind}-title`)?.focus({ preventScroll: true });
        document.getElementById(`record-form-${kind}`)?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      });
    }} />)}</div>
    {message && createPortal(<div className={`storage-notice ${message.failed ? "is-error" : ""}`} role={message.failed ? "alert" : "status"}>
      {message.text}<button type="button" aria-label="بستن پیام" onClick={() => setMessage(null)}>×</button>
    </div>, document.body)}
  </>;
}
export function RecordsPage() {
  const { ready, data, resetVersion } = useFinance();
  return <main className="records-page" aria-label="رویداد ها">
    <div className="records-page-heading"><p>ثبت و مدیریت اطلاعات</p><h1>رویداد ها</h1></div>
    {!ready ? <p role="status">در حال بارگذاری اطلاعات…</p> : data ? <RecordsContent key={resetVersion} /> : <p>برای ادامه، اطلاعات را از منوی بیشتر بازیابی کنید.</p>}
  </main>;
}
