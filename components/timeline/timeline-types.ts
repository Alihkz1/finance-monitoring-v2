import type { PersianDate } from "@/lib/storage/finance-data";
export type TimelineEvent = {
  id: string; title: string; amount: number; type: "income" | "expense" | "bank";
  date: PersianDate; scheduledDate: PersianDate; source?: string; installment?: number; months?: number; completed: boolean;
};
export type TimelineGroup = { date: PersianDate; items: TimelineEvent[]; spending: number; balance: number };
