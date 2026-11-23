import P from "./planner";
import type { PersianDate } from "../storage/finance-data";
export function currentMonthIndex(groups: readonly { date: PersianDate }[], today: PersianDate): number {
  if (!groups.length) return -1;
  const monthStart = P.ordinal([today[0], today[1], 1]);
  const next = groups.findIndex(group => P.ordinal(group.date) >= monthStart);
  return next === -1 ? groups.length - 1 : next;
}
