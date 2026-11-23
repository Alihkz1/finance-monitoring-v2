import { useState } from "react";
import { useFinance } from "@/components/storage/finance-provider";
import { Input } from "@/components/ui/input";
import { FormLabel } from "@/components/ui/form-label";
import { AmountInput } from "@/components/ui/amount-input";
import { PersianDatePicker } from "@/components/ui/persian-date-picker";
import { formatNumber, tehranToday } from "@/lib/formatters";
import { parseAmount } from "@/lib/finance/record-actions";
import { saveSpending } from "@/lib/finance/spending";
import type { FinancialRecord, PersianDate } from "@/lib/storage/finance-data";
export function SpendingForm({ editing, onDone, notify }: { editing?: FinancialRecord; onDone: () => void; notify: (message: string, failed?: boolean) => void }) {
  const { data, save } = useFinance();
  const [title,setTitle] = useState(editing?.title || "");
  const [amount,setAmount] = useState(editing ? formatNumber(editing.amount) : "");
  const [date,setDate] = useState<PersianDate>(editing?.date || tehranToday());
  return <section className="spending-panel spending-form-panel"><h2>{editing ? "ویرایش خرج" : "ثبت خرج جدید"}</h2>
    <form noValidate onSubmit={event => {
      event.preventDefault();
      try {
        if (!data) throw Error("اطلاعات بارگذاری نشده است.");
        if (!title.trim()) throw Error("عنوان خرج را وارد کنید.");
        save(saveSpending(data, { id: editing?.id || crypto.randomUUID(), title: title.trim(), amount: parseAmount(amount), date }, editing));
        notify(editing ? "همان خرج ویرایش شد." : "خرج ثبت شد."); onDone();
      } catch (error) { notify((error as Error).message, true); }
    }}>
      <FormLabel htmlFor="spending-title">عنوان خرج</FormLabel><Input id="spending-title" maxLength={100} value={title} onChange={e => setTitle(e.target.value)} placeholder="مثلاً خرید، رفت‌وآمد یا غذا" />
      <FormLabel htmlFor="spending-amount">هزینه <em>تومان</em></FormLabel><AmountInput id="spending-amount" value={amount} onChange={setAmount} />
      <PersianDatePicker label="تاریخ دقیق شمسی" value={date} onChange={setDate} />
      <p className="spending-note">خرج‌های روز مبنا و قبل از آن در این دفتر باقی می‌مانند، اما از موجودی مبنا کم نمی‌شوند. هزینه یا قسطی را که جدا ثبت کرده‌اید، اینجا دوباره وارد نکنید.</p>
      <div className="spending-actions"><button type="submit" className="spending-primary">{editing ? "ذخیرهٔ تغییرات" : "ثبت خرج"}</button>{editing && <button type="button" className="spending-quiet" onClick={onDone}>لغو ویرایش</button>}</div>
    </form>
  </section>;
}
