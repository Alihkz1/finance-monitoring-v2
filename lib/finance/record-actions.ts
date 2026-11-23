import P from "./planner";
import { parseFinanceData, type FinanceData, type FinancialRecord, type Loan, type PersianDate } from "../storage/finance-data";
import { tehranToday } from "../formatters";

export type RecordKind = "expenses" | "incomes" | "loans";
export function latinDigits(value: string) {
  return value.replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 1776)).replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 1632));
}
export function parseAmount(value: string, allowZero = false): number {
  const raw = latinDigits(value).replace(/[,٬\s]/g, "");
  if (!/^\d+$/.test(raw) || !Number.isSafeInteger(+raw) || +raw > 1e10 || +raw < (allowZero ? 0 : 1)) throw Error("مبلغ صحیح و معتبر به تومان وارد کنید.");
  return +raw;
}
export function saveBaseline(data: FinanceData, savings: number, base: PersianDate): FinanceData {
  return parseFinanceData({ ...data, savings, base });
}
export function saveRecord(data: FinanceData, kind: RecordKind, record: FinancialRecord | Loan): FinanceData {
  const existing = data[kind].find(x => x.id === record.id);
  if (!existing && P.ordinal(record.date) < P.ordinal(data.base)) throw Error("تاریخ رویداد جدید نباید قبل از مبنا باشد.");
  if (!existing && data[kind].length >= 200) throw Error("حداکثر ۲۰۰ رکورد در هر بخش قابل ثبت است.");
  if (kind === "loans" && (!('months' in record) || record.months < 1 || record.months > 360)) throw Error("تعداد ماه‌ها باید بین ۱ تا ۳۶۰ باشد.");
  if (kind === "loans" && existing && 'months' in record && 'paid' in existing && Object.keys(existing.paid || {}).some(index => +index > record.months)) throw Error("تعداد اقساط نمی‌تواند کمتر از شمارهٔ اقساط پرداخت‌شده باشد.");
  const items = existing ? data[kind].map(x => x.id === record.id ? record : x) : [...data[kind], record];
  return parseFinanceData({ ...data, [kind]: items });
}
export function deleteRecord(data: FinanceData, kind: RecordKind, id: string): FinanceData {
  return parseFinanceData({ ...data, [kind]: data[kind].filter(x => x.id !== id) });
}
export function toggleCompleted(data: FinanceData, kind: RecordKind, id: string, installment?: number): FinanceData {
  const record = data[kind].find(x => x.id === id);
  if (!record) throw Error("رکورد پیدا نشد؛ صفحه را تازه کنید.");
  if (kind === "loans") {
    const loan = record as Loan;
    if (!installment || installment < 1 || installment > loan.months) throw Error("شمارهٔ قسط معتبر نیست.");
    if (!loan.paid?.[installment] && P.ordinal(tehranToday()) < P.ordinal(data.base)) throw Error("تاریخ امروز قبل از مبنای محاسبه است.");
    const paid = { ...loan.paid };
    if (paid[installment]) delete paid[installment]; else paid[installment] = tehranToday();
    return saveRecord(data, kind, { ...loan, paid });
  }
  if (!(record as FinancialRecord).settledOn && P.ordinal(tehranToday()) < P.ordinal(data.base)) throw Error("تاریخ امروز قبل از مبنای محاسبه است.");
  const next = { ...record } as FinancialRecord;
  if (next.settledOn) delete next.settledOn; else next.settledOn = tehranToday();
  return saveRecord(data, kind, next);
}
