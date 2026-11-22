import { formatNumber } from "@/lib/formatters";
import { StatCard } from "./stat-card";

export function RemainingLoansCard({ amount, count }: { amount: number; count: number }) {
  return <StatCard variant="loans" title="جمع اقساط باقی‌مانده" amount={amount}
    icon="m3 10 9-6 9 6M4 10h16M5 20h14M7 11v6m5-6v6m5-6v6"
    description={`${formatNumber(count)} قسط پرداخت‌نشده`} />;
}
