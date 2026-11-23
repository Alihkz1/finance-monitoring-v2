import P from "./planner";
import Finance from "./calculations";
import { tehranToday } from "../formatters";
import { parseFinanceData, type FinanceData, type FinancialRecord } from "../storage/finance-data";
export type SpendingMonth = { year: number; month: number; total: number; items: FinancialRecord[] };
export function groupSpending(items: readonly FinancialRecord[]): SpendingMonth[] {
  const groups = new Map<string, SpendingMonth>();
  for (const item of items) {
    const key = `${item.date[0]}-${item.date[1]}`;
    const group = groups.get(key) || { year: item.date[0], month: item.date[1], total: 0, items: [] };
    group.total += item.amount; group.items.push(item); groups.set(key, group);
  }
  return [...groups.values()].sort((a,b) => b.year-a.year || b.month-a.month).map(group => ({ ...group,
    items: group.items.sort((a,b) => P.ordinal(b.date)-P.ordinal(a.date) || b.id.localeCompare(a.id)) }));
}
export function saveSpending(data: FinanceData, item: FinancialRecord, original?: FinancialRecord): FinanceData {
  if (!Finance.dateOK(item.date, 1600) || P.ordinal(item.date) > P.ordinal(tehranToday())) throw Error("تاریخ خرج باید امروز یا یکی از روزهای گذشته باشد.");
  if (original && JSON.stringify(data.spentItems.find(x => x.id === original.id)) !== JSON.stringify(original)) throw Error("این خرج تغییر کرده است؛ ویرایش را دوباره باز کنید.");
  if (!original && data.spentItems.some(x => x.id === item.id)) throw Error("شناسهٔ خرج تکراری است.");
  if (!original && data.spentItems.length >= 5000) throw Error("حداکثر ۵۰۰۰ خرج قابل ثبت است.");
  return parseFinanceData({ ...data, spentItems: original ? data.spentItems.map(x => x.id === item.id ? item : x) : [...data.spentItems, item] });
}
export function removeSpending(data: FinanceData, id: string): FinanceData {
  return parseFinanceData({ ...data, spentItems: data.spentItems.filter(x => x.id !== id) });
}
