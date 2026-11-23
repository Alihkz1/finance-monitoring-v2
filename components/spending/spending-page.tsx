"use client";
import { useState } from "react";
import { createPortal } from "react-dom";
import { useFinance } from "@/components/storage/finance-provider";
import { formatNumber } from "@/lib/formatters";
import { groupSpending, removeSpending } from "@/lib/finance/spending";
import type { FinancialRecord } from "@/lib/storage/finance-data";
import { SpendingForm } from "./spending-form";
import { SpendingMonth } from "./spending-month";
function SpendingContent() {
  const { data, save } = useFinance();
  const [editing,setEditing] = useState<FinancialRecord>();
  const [version,setVersion] = useState(0);
  const [message,setMessage] = useState<{text:string;failed:boolean} | null>(null);
  if (!data) return null;
  const notify = (text: string, failed = false) => setMessage({text,failed});
  const reset = () => { setEditing(undefined); setVersion(v => v+1); };
  return <>
    <div className="spending-heading"><h1>خرج‌های انجام‌شده</h1><div className="spending-summary"><strong>{formatNumber(data.spentItems.reduce((n,x) => n+x.amount,0))} <small>تومان</small></strong><span>{formatNumber(data.spentItems.length)} خرج</span></div></div>
    <div className="spending-layout">
      <SpendingForm key={`${editing?.id || "new"}-${version}`} editing={editing} onDone={reset} notify={notify} />
      <div className="spending-months">{data.spentItems.length ? groupSpending(data.spentItems).map(group => <SpendingMonth key={`${group.year}-${group.month}`} group={group} onEdit={item => {
        setEditing(item); setVersion(v => v+1);
        document.querySelector(".spending-form-panel")?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth"});
      }} onDelete={item => {
        if (!window.confirm(`«${item.title}» حذف شود؟`)) return;
        try { save(removeSpending(data,item.id)); if (editing?.id === item.id) reset(); notify("خرج حذف شد."); }
        catch(error) { notify((error as Error).message,true); }
      }} />) : <div className="spending-empty"><h2>اولین خرجت را ثبت کن</h2><p>عنوان، هزینه و تاریخ را وارد کن؛ جمع هر ماه اینجا نمایش داده می‌شود.</p></div>}</div>
    </div>
    {message && createPortal(<div className={`storage-notice ${message.failed ? "is-error" : ""}`} role={message.failed ? "alert" : "status"}>{message.text}<button type="button" aria-label="بستن پیام" onClick={() => setMessage(null)}>×</button></div>,document.body)}
  </>;
}
export function SpendingPage() {
  const {ready,data,resetVersion} = useFinance();
  return <main className="spending-page" aria-label="خرج‌های انجام‌شده">{!ready ? <p role="status">در حال بارگذاری اطلاعات…</p> : data ? <SpendingContent key={resetVersion} /> : <p>برای ادامه، اطلاعات را از منوی بیشتر بازیابی کنید.</p>}</main>;
}
