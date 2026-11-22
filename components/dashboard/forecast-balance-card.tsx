import { StatCard } from "./stat-card";

export function ForecastBalanceCard({ amount, date }: { amount: number | null; date?: string }) {
  return <StatCard variant="forecast" title="مانده پس از آخرین رویداد" amount={amount}
    icon="M4 18h16M5 14l5-5 4 3 5-7M15 5h4v4"
    description={date || "هنوز رویدادی ثبت نشده"} />;
}
