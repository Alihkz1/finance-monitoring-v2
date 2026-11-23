import { useState } from "react";
import P from "@/lib/finance/planner";
import { formatNumber, formatPersianDate } from "@/lib/formatters";
import type { Loan, PersianDate } from "@/lib/storage/finance-data";
export function LoanInstallments({ loan, onToggle, highlightDate }: { highlightDate?: PersianDate; loan: Loan; onToggle: (index: number) => void }) {
  const isToday = (index: number) => !!highlightDate && !loan.paid?.[index] && P.ordinal(P.month(loan.date, index - 1)) === P.ordinal(highlightDate);
  const [open, setOpen] = useState(() => Array.from({ length: loan.months }, (_, i) => i + 1).some(isToday));
  return <details open={open} className="records-installments" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>اقساط: {formatNumber(Object.keys(loan.paid || {}).length)} پرداخت‌شده</summary>
    {open && Array.from({ length: loan.months }, (_, i) => i + 1).map(index => <div key={index} className={isToday(index) ? "records-installment--today" : undefined}>
      <span>{isToday(index) && <strong className="records-today-badge">سررسید امروز</strong>}قسط {formatNumber(index)} · {formatPersianDate(P.month(loan.date, index - 1))}
        {loan.paid?.[index] && <small className="records-completed"> · پرداخت‌شده در {formatPersianDate(loan.paid[index])}</small>}
      </span>
      <button type="button" className="records-quiet" aria-pressed={!!loan.paid?.[index]} onClick={() => onToggle(index)}>{loan.paid?.[index] ? "لغو پرداخت" : "پرداخت شد"}</button>
    </div>)}
  </details>;
}
