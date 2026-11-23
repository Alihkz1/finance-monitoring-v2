"use client";

import { useSyncExternalStore } from "react";
import { useFinance } from "@/components/storage/finance-provider";
import Finance from "@/lib/finance/calculations";
import { tehranToday, formatPersianDate } from "@/lib/formatters";
import { formatDate } from "@/lib/formatters";
import { CurrentBalanceCard } from "./current-balance-card";
import { RemainingLoansCard } from "./remaining-loans-card";
import { ForecastBalanceCard } from "./forecast-balance-card";
import { PlannedIncomeCard } from "./planned-income-card";

export type DashboardSummary = {
  currentBalance: number | null;
  remainingLoansAmount: number;
  remainingLoansCount: number;
  forecastBalance: number | null;
  forecastDate?: string;
  plannedIncomeAmount: number;
  plannedIncomeCount: number;
};

// Initial state before browser storage is loaded; no sample balances.
const emptySummary: DashboardSummary = {
  currentBalance: 0,
  remainingLoansAmount: 0,
  remainingLoansCount: 0,
  forecastBalance: null,
  plannedIncomeAmount: 0,
  plannedIncomeCount: 0,
};

const today = () => formatDate(new Date());
const serverDate = () => "";
function subscribeToDate(onChange: () => void) {
  const timer = window.setInterval(onChange, 15000);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

export function DashboardStats({ summary = emptySummary }: { summary?: DashboardSummary }) {
  const date = useSyncExternalStore(subscribeToDate, today, serverDate);
  const { data, ready } = useFinance();
  if (!ready || !date) return <p role="status">در حال بارگذاری اطلاعات…</p>;
  if (!data) return <p role="status">اطلاعات مالی در دسترس نیست؛ از منوی بیشتر بازیابی کنید.</p>;
  if (ready && data) {
    const view = Finance.snapshot(data, tehranToday());
    summary = {
      currentBalance: view.todayBalance,
      remainingLoansAmount: view.unpaidAmount,
      remainingLoansCount: view.unpaidCount,
      forecastBalance: view.final?.balance ?? null,
      forecastDate: view.final ? formatPersianDate(view.final.date) : undefined,
      plannedIncomeAmount: view.pendingAmount,
      plannedIncomeCount: view.pendingCount,
    };
  }
  return (
    <section className="dashboard-stats" aria-label="خلاصه مالی">
      <CurrentBalanceCard amount={summary.currentBalance} date={date} description={summary.currentBalance === null ? "تاریخ مبنا هنوز نرسیده است" : undefined} />
      <RemainingLoansCard amount={summary.remainingLoansAmount} count={summary.remainingLoansCount} />
      <ForecastBalanceCard amount={summary.forecastBalance} date={summary.forecastDate} />
      <PlannedIncomeCard amount={summary.plannedIncomeAmount} count={summary.plannedIncomeCount} />
    </section>
  );
}
