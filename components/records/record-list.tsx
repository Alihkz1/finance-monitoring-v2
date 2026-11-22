import { useFinance } from "@/components/storage/finance-provider";
import { formatNumber, formatPersianDate } from "@/lib/formatters";
import { deleteRecord, toggleCompleted, type RecordKind } from "@/lib/finance/record-actions";
import P from "@/lib/finance/planner";
import type { FinancialRecord, Loan } from "@/lib/storage/finance-data";
import type { Notify } from "./records-page";

const headings = { loans: "وام‌های ثبت‌شده", expenses: "هزینه‌های ثبت‌شده", incomes: "درآمدهای ثبت‌شده" };
export function RecordList({ kind, notify, onEdit }: { kind: RecordKind; notify: Notify; onEdit: (record: FinancialRecord | Loan) => void }) {
  const { data, save } = useFinance();
  if (!data) return null;
  function action(fn: () => void) { try { fn(); notify("تغییرات ذخیره شد."); } catch (error) { notify((error as Error).message, true); } }
  return <section className={`records-panel records-list records-list--${kind}`}>
    <div className="records-section-top"><h2>{headings[kind]}</h2><span>{formatNumber(data[kind].length)}</span></div>
    {!data[kind].length && <p className="records-note">هنوز موردی ثبت نشده است.</p>}
    {data[kind].map(record => <article className="records-item" key={record.id}>
      <div className="records-item-heading"><h3>{record.title}</h3><span>{formatNumber(record.amount)} <small>تومان</small></span></div>
      <p className="records-note">{formatPersianDate(record.date)}{kind === "loans" && ` · ${formatNumber((record as Loan).months)} قسط`}</p>
      <div className="records-item-actions">
        <button type="button" className="records-quiet" onClick={() => onEdit(record)}>ویرایش</button>
        <button type="button" className="records-danger" onClick={() => {
          if (window.confirm(`«${record.title}» حذف شود؟`)) action(() => save(deleteRecord(data!, kind, record.id)));
        }}>حذف</button>
        {kind !== "loans" && <button type="button" className="records-quiet" onClick={() => action(() => save(toggleCompleted(data!, kind, record.id)))}>
          {(record as FinancialRecord).settledOn ? "لغو تأیید" : kind === "incomes" ? "دریافت شد" : "پرداخت شد"}
        </button>}
      </div>
      {kind === "loans" ? <details className="records-installments"><summary>اقساط: {formatNumber(Object.keys((record as Loan).paid || {}).length)} پرداخت‌شده</summary>
        {Array.from({ length: (record as Loan).months }, (_, i) => i + 1).map(index => <div key={index}>
          <span>قسط {formatNumber(index)} · {formatPersianDate(P.month(record.date, index - 1))}</span>
          <button type="button" className="records-quiet" aria-pressed={!!(record as Loan).paid?.[index]} onClick={() => action(() => save(toggleCompleted(data!, kind, record.id, index)))}>
            {(record as Loan).paid?.[index] ? "لغو پرداخت" : "پرداخت شد"}
          </button>
        </div>)}
      </details> : (record as FinancialRecord).settledOn && <p className="records-completed">تأییدشده در {formatPersianDate((record as FinancialRecord).settledOn!)}</p>}
    </article>)}
  </section>;
}
