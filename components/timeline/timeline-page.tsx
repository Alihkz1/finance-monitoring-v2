"use client";
import { useSyncExternalStore } from "react";
import type { PersianDate } from "@/lib/storage/finance-data";
import Link from "next/link";
import { useFinance } from "@/components/storage/finance-provider";
import Finance from "@/lib/finance/calculations";
import { formatNumber, formatPersianDate, tehranToday } from "@/lib/formatters";
import { TimelineList } from "./timeline-list";
import type { TimelineGroup } from "./timeline-types";
const getDay = () => tehranToday().join("-");
const serverDay = () => "";
function subscribeToDay(update: () => void) {
  const timer = window.setInterval(update, 15000);
  window.addEventListener("focus", update);
  document.addEventListener("visibilitychange", update);
  return () => { clearInterval(timer); window.removeEventListener("focus", update); document.removeEventListener("visibilitychange", update); };
}
export function TimelinePage() {
  const { data, ready, resetVersion } = useFinance();
  const todayKey = useSyncExternalStore(subscribeToDay, getDay, serverDay);
  const today = todayKey ? todayKey.split("-").map(Number) as PersianDate : null;
  const view = data && today ? Finance.snapshot(data, today) : null;
  const groups = (view?.groups || []) as TimelineGroup[];
  const deficit = groups.find(group => group.balance < 0);
  return <main className="timeline-page" aria-label="تایم لاین">
    <h1>تایم لاین</h1>
    {!ready ? <p role="status">در حال بارگذاری اطلاعات…</p> : !view ? <p>برای ادامه، اطلاعات را از منوی بیشتر بازیابی کنید.</p> : <section className="timeline-panel" aria-label="مسیر مالی">
      <div className="timeline-section-heading"><h2>پس از هر دریافت و پرداخت چقدر می‌ماند؟</h2><span>{formatNumber(view.events.length)} رویداد</span></div>
      <p className="timeline-explanation">مانده = پس‌انداز مبنا + درآمدهای دریافتی تا این تاریخ − خرج‌های انجام‌شده پس از مبنا − هزینه‌ها و اقساط تا همین تاریخ.</p>
      <div className="timeline-legend" aria-label="راهنمای رنگ رویدادها"><span className="timeline-event--income">درآمد · افزایش موجودی</span><span className="timeline-event--expense">هزینه · کاهش موجودی</span><span className="timeline-event--bank">قسط بانکی · کاهش موجودی</span></div>
      {!!groups.length && <p className={`timeline-insight${deficit ? " is-warning" : ""}`}>{deficit ? `در ${formatPersianDate(deficit.date)} مانده منفی می‌شود؛ درآمدهای بعدی ممکن است آن را جبران کنند.` : "مانده در پایان تمام روزهای ثبت‌شده، با احتساب درآمد و خرج‌های انجام‌شده، کافی است."}</p>}
      {groups.length ? <TimelineList key={resetVersion} groups={groups} today={today!} /> : <div className="timeline-empty"><p>هنوز رویدادی ثبت نشده است.</p><Link href="/records">ثبت اولین رویداد</Link></div>}
    </section>}
  </main>;
}
