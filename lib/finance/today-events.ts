import P from "./planner";
import type { FinanceData, PersianDate } from "../storage/finance-data";
export function pendingTodayCount(data: FinanceData, today: PersianDate): number {
  const day = P.ordinal(today);
  let count = [...data.expenses, ...data.incomes].filter(record => !record.settledOn && P.ordinal(record.date) === day).length;
  for (const loan of data.loans) {
    for (let index = 1; index <= loan.months; index++) {
      if (!loan.paid?.[index] && P.ordinal(P.month(loan.date, index - 1)) === day) count++;
    }
  }
  return count;
}
