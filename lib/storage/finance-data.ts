import Finance from "../finance/calculations";
import { tehranToday } from "../formatters";

export type PersianDate = [number, number, number];
export type FinancialRecord = { id: string; title: string; amount: number; date: PersianDate; settledOn?: PersianDate };
export type Loan = Omit<FinancialRecord, "settledOn"> & { months: number; paid?: Record<string, PersianDate> };
export type FinanceData = { savings: number; base: PersianDate; expenses: FinancialRecord[]; incomes: FinancialRecord[]; loans: Loan[]; spentItems: FinancialRecord[] };
export const STORAGE_KEY = "mandeh-planner-v1";
export function emptyFinanceData(): FinanceData {
  return { savings: 0, base: tehranToday(), expenses: [], incomes: [], loans: [], spentItems: [] };
}
export function parseFinanceData(input: unknown): FinanceData {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw Error("فایل اطلاعات معتبر نیست.");
  const value = input as Record<string, unknown>;
  const normalized: Record<string, unknown> = { ...value, incomes: value.incomes ?? [], spentItems: value.spentItems ?? [] };
  if (!Finance.valid(normalized, tehranToday())) throw Error("عنوان، مبلغ، تاریخ یا ساختار اطلاعات معتبر نیست.");
  const cleanRecord = (record: FinancialRecord): FinancialRecord => ({ id: record.id, title: record.title, amount: record.amount, date: [...record.date], ...(record.settledOn ? { settledOn: [...record.settledOn] as PersianDate } : {}) });
  const clean = normalized as unknown as FinanceData;
  return {
    savings: clean.savings, base: [...clean.base],
    expenses: clean.expenses.map(cleanRecord), incomes: clean.incomes.map(cleanRecord),
    loans: clean.loans.map(loan => ({
      id: loan.id, title: loan.title, amount: loan.amount, date: [...loan.date], months: loan.months,
      ...(loan.paid ? { paid: Object.fromEntries(Object.entries(loan.paid).map(([index, date]) => [index, [...date]])) } : {})
    })),
    spentItems: clean.spentItems.map(item => ({ id: item.id, title: item.title, amount: item.amount, date: [...item.date] })),
  };
}
export function parseBackup(text: string): FinanceData {
  if (new TextEncoder().encode(text).length > 10 * 1024 * 1024) throw Error("حجم فایل نباید بیشتر از ۱۰ مگابایت باشد.");
  let value;
  try { value = JSON.parse(text); } catch { throw Error("فایل JSON معتبر نیست."); }
  if (value?.app === "cash-ziad") {
    if (value.version !== 1) throw Error("نسخهٔ این فایل پشتیبانی نمی‌شود.");
    return parseFinanceData(value.data);
  }
  return parseFinanceData(value); // Original HTML app exports.
}
