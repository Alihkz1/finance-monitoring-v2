import { FormLabel } from "@/components/ui/form-label";
import { useState } from "react";
import { useFinance } from "@/components/storage/finance-provider";
import { formatNumber } from "@/lib/formatters";
import { saveBaseline, parseAmount } from "@/lib/finance/record-actions";
import type { PersianDate } from "@/lib/storage/finance-data";
import { FormPanel } from "./form-panel";
import { AmountInput } from "@/components/ui/amount-input";
import { PersianDatePicker } from "@/components/ui/persian-date-picker";
import type { Notify } from "./records-page";

export function BaselineForm({ notify }: { notify: Notify }) {
  const { data, save } = useFinance();
  const [initial] = useState(() => JSON.stringify({ savings: data!.savings, base: data!.base }));
  const [amount, setAmount] = useState(data!.savings ? formatNumber(data!.savings) : "");
  const [date, setDate] = useState<PersianDate>(data!.base);
  return <FormPanel step="۰۱" title="نقطهٔ شروع"><form noValidate onSubmit={event => {
    event.preventDefault();
    try {
      if (!data || initial !== JSON.stringify({ savings: data.savings, base: data.base })) throw Error("مبنای محاسبه تغییر کرده است؛ صفحه را تازه کنید.");
      save(saveBaseline(data, parseAmount(amount, true), date));
      notify("مبنای محاسبه ذخیره شد.");
    } catch (error) { notify((error as Error).message, true); }
  }}>
    <FormLabel htmlFor="baseline-amount">پس‌انداز فعلی <em>تومان</em></FormLabel>
    <AmountInput id="baseline-amount" value={amount} onChange={setAmount} placeholder="مثلاً ۵۰٬۰۰۰٬۰۰۰" />
    <PersianDatePicker label="تاریخ مبنای پس‌انداز" value={date} onChange={setDate} />
    <p className="records-note">موجودی فعلی را پس از خرج‌های انجام‌شده وارد کنید. خرج‌های روز مبنا دوباره از این مبلغ کم نمی‌شوند.</p>
    <button type="submit" className="records-primary">ذخیرهٔ مبنای محاسبه</button>
  </form></FormPanel>;
}
