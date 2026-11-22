"use client";

import { useSyncExternalStore } from "react";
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

// Empty state until the financial store is migrated; no sample balances.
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
  return (
    <section className="dashboard-stats" aria-label="خلاصه مالی">
      <CurrentBalanceCard amount={summary.currentBalance} date={date} />
      <RemainingLoansCard amount={summary.remainingLoansAmount} count={summary.remainingLoansCount} />
      <ForecastBalanceCard amount={summary.forecastBalance} date={summary.forecastDate} />
      <PlannedIncomeCard amount={summary.plannedIncomeAmount} count={summary.plannedIncomeCount} />
    </section>
  );
}
