import { formatNumber } from "@/lib/formatters";
import { StatCard } from "./stat-card";

export function PlannedIncomeCard({ amount, count }: { amount: number; count: number }) {
  return <StatCard variant="income" title="درآمدهای کسب‌نشده" amount={amount}
    icon="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"
    description={`${formatNumber(count)} درآمد برنامه ریزی شده`} />;
}
