import { formatNumber, formatPersianDate, formatPersianMonth } from "@/lib/formatters";
import type { SpendingMonth as Month } from "@/lib/finance/spending";
import type { FinancialRecord } from "@/lib/storage/finance-data";
export function SpendingMonth({ group, onEdit, onDelete }: { group: Month; onEdit: (item: FinancialRecord) => void; onDelete: (item: FinancialRecord) => void }) {
  return <section className="spending-panel spending-month">
    <div className="spending-month-heading"><h2>{formatPersianMonth([group.year,group.month,1])}</h2><strong>{formatNumber(group.total)} <small>تومان</small></strong></div>
    <p className="spending-note">{formatNumber(group.items.length)} خرج ثبت‌شده</p>
    <div className="spending-items">{group.items.map(item => <article className="spending-item" key={item.id}>
      <div><h3>{item.title}</h3><p>{formatPersianDate(item.date)}</p><strong>{formatNumber(item.amount)} <small>تومان</small></strong></div>
      <div className="spending-item-actions"><button type="button" className="spending-quiet" onClick={() => onEdit(item)}>ویرایش</button><button type="button" className="spending-danger" onClick={() => onDelete(item)}>حذف</button></div>
    </article>)}</div>
  </section>;
}
