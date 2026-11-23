import { StatCard } from "./stat-card";

export function CurrentBalanceCard({ amount, date, description }: { amount: number | null; date: string; description?: string }) {
  return <StatCard variant="balance" title="موجودی امروز" amount={amount} date={date}
    icon="M3 6h16v14H3zM3 6V3h13M15 10h6v6h-6zM17 13h1" description={description || "بر اساس دریافت‌ها و پرداخت‌های تأییدشده"} />;
}
