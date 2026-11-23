import P from "@/lib/finance/planner";
import { useFinance } from "@/components/storage/finance-provider";
import { formatNumber, formatPersianDate } from "@/lib/formatters";
import { deleteRecord, toggleCompleted, type RecordKind } from "@/lib/finance/record-actions";
import { LoanInstallments } from "./loan-installments";
import type { FinancialRecord, Loan, PersianDate } from "@/lib/storage/finance-data";
import type { Notify } from "./records-page";

const headings = { loans: "وام‌های ثبت‌شده", expenses: "هزینه‌های ثبت‌شده", incomes: "درآمدهای ثبت‌شده" };
export function RecordList({ kind, notify, onEdit, highlightDate }: { highlightDate?: PersianDate; kind: RecordKind; notify: Notify; onEdit: (record: FinancialRecord | Loan) => void }) {
  const { data, save } = useFinance();
  if (!data) return null;
  function action(fn: () => void) { try { fn(); notify("تغییرات ذخیره شد."); } catch (error) { notify((error as Error).message, true); } }
  return <section className={`records-panel records-list records-list--${kind}`}>
    <div className="records-section-top"><h2>{headings[kind]}</h2><span>{formatNumber(data[kind].length)}</span></div>
    {!data[kind].length && <p className="records-note">هنوز موردی ثبت نشده است.</p>}
    {data[kind].map(record => {
      const today = highlightDate && P.ordinal(highlightDate);
      const dueToday = today !== undefined && (kind === "loans"
        ? Array.from({ length: (record as Loan).months }, (_, i) => i + 1).some(index => !(record as Loan).paid?.[index] && P.ordinal(P.month(record.date, index - 1)) === today)
        : !(record as FinancialRecord).settledOn && P.ordinal(record.date) === today);
      return <article className={`records-item${dueToday ? " records-item--today" : ""}`} key={record.id}>
      {dueToday && <p className="records-today-badge">امروز · در انتظار {kind === "incomes" ? "دریافت" : "پرداخت"}</p>}
      <div className="records-item-heading"><h3>{record.title}</h3><span>{formatNumber(record.amount)} <small>تومان</small></span></div>
      <p className="records-note">{formatPersianDate(record.date)}{kind === "loans" && ` · ${formatNumber((record as Loan).months)} قسط · مجموع ${formatNumber((record as Loan).amount * (record as Loan).months)} تومان`}</p>
      {kind !== "loans" && !(record as FinancialRecord).settledOn && <p className="records-note">در انتظار {kind === "incomes" ? "دریافت" : "پرداخت"}</p>}
      <div className="records-item-actions">
        <button type="button" className="records-quiet" onClick={() => onEdit(record)}>ویرایش</button>
        <button type="button" className="records-danger" onClick={() => {
          if (window.confirm(`«${record.title}» حذف شود؟`)) action(() => save(deleteRecord(data!, kind, record.id)));
        }}>حذف</button>
        {kind !== "loans" && <button type="button" className="records-quiet" onClick={() => action(() => save(toggleCompleted(data!, kind, record.id)))}>
          {(record as FinancialRecord).settledOn ? "لغو تأیید" : kind === "incomes" ? "دریافت شد" : "پرداخت شد"}
        </button>}
      </div>
      {kind === "loans" ? <LoanInstallments key={`${record.id}-${highlightDate?.join("-") || "normal"}`} highlightDate={highlightDate} loan={record as Loan} onToggle={index => action(() => save(toggleCompleted(data!, kind, record.id, index)))} /> : (record as FinancialRecord).settledOn && <p className="records-completed">تأییدشده در {formatPersianDate((record as FinancialRecord).settledOn!)}</p>}
    </article>; })}
  </section>;
}
