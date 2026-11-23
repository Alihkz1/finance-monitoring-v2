"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useFinance } from "@/components/storage/finance-provider";
import { formatNumber, tehranToday } from "@/lib/formatters";
import { pendingTodayCount } from "@/lib/finance/today-events";
import type { PersianDate } from "@/lib/storage/finance-data";
const getDay = () => tehranToday().join("-");
const serverDay = () => "";
function subscribe(update: () => void) {
  const timer = window.setInterval(update, 15000);
  window.addEventListener("focus", update);
  document.addEventListener("visibilitychange", update);
  return () => { clearInterval(timer); window.removeEventListener("focus", update); document.removeEventListener("visibilitychange", update); };
}
export function TodayEventsReminder() {
  const { data, ready } = useFinance();
  const date = useSyncExternalStore(subscribe, getDay, serverDay);
  if (!ready || !data || !date) return null;
  const count = pendingTodayCount(data, date.split("-").map(Number) as PersianDate);
  if (!count) return null;
  return <Link className="today-events-reminder" href="/records#records-lists" aria-label={`رویداد های امروز، ${formatNumber(count)} مورد تأییدنشده`}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v4m8-4v4M4 10h16M4 5h16v16H4zM12 13v3m0 2h.01"/></svg>
    <span>رویداد های امروز</span><span className="today-events-count">{formatNumber(count)}</span>
  </Link>;
}
