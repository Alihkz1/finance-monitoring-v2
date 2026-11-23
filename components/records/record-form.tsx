import { Input } from "@/components/ui/input";
import { FormLabel } from "@/components/ui/form-label";
import { useState } from "react";
import { useFinance } from "@/components/storage/finance-provider";
import { formatNumber, formatInteger, tehranToday } from "@/lib/formatters";
import { parseAmount, saveRecord, type RecordKind } from "@/lib/finance/record-actions";
import type { FinancialRecord, Loan, PersianDate } from "@/lib/storage/finance-data";
import { AmountInput } from "@/components/ui/amount-input";
import { PersianDatePicker } from "@/components/ui/persian-date-picker";
import { FormPanel } from "./form-panel";
import type { Notify } from "./records-page";

export type RecordFormProps = { notify: Notify; edit?: FinancialRecord | Loan; onSaved: () => void };
const copy = {
  expenses: { step: "۰۲", title: "هزینهٔ پیش رو", label: "عنوان هزینه", placeholder: "مثلاً اجاره، خرید لپ‌تاپ", date: "تاریخ پرداخت شمسی", action: "افزودن هزینه" },
  loans: { step: "۰۳", title: "اقساط بانکی", label: "عنوان وام یا بانک", placeholder: "مثلاً وام بانک ملت", date: "تاریخ اولین قسط باقی‌مانده", action: "افزودن اقساط" },
  incomes: { step: "۰۴", title: "درآمد پیش رو", label: "عنوان درآمد", placeholder: "مثلاً حقوق، پاداش یا طلب", date: "تاریخ دریافت شمسی", action: "افزودن درآمد" },
};
export function RecordForm({ kind, notify, edit, onSaved }: RecordFormProps & { kind: RecordKind }) {
  const { data, save } = useFinance();
  const config = copy[kind];
  const [title, setTitle] = useState(edit?.title || "");
  const [amount, setAmount] = useState(edit ? formatNumber(edit.amount) : "");
  const [months, setMonths] = useState(edit && "months" in edit ? formatInteger(edit.months) : "");
  const [date, setDate] = useState<PersianDate>(edit?.date || tehranToday());
  return <FormPanel id={`record-form-${kind}`} step={config.step} title={edit ? `ویرایش ${config.title}` : config.title}>
    <form noValidate onSubmit={event => {
      event.preventDefault();
      try {
        if (!data) throw Error("اطلاعات بارگذاری نشده است.");
        if (!title.trim()) throw Error("عنوان را وارد کنید.");
        if (edit && JSON.stringify(data[kind].find(x => x.id === edit.id)) !== JSON.stringify(edit)) throw Error("این رکورد تغییر کرده است؛ ویرایش را دوباره باز کنید.");
        const record = { ...edit, id: edit?.id || crypto.randomUUID(), title: title.trim(), amount: parseAmount(amount), date };
        save(saveRecord(data, kind, kind === "loans" ? { ...record, months: parseAmount(months) } : record));
        setTitle(""); setAmount(""); setMonths("");
        onSaved(); notify(edit ? "تغییرات ذخیره شد." : "با موفقیت ثبت شد.");
      } catch (error) { notify((error as Error).message, true); }
    }}>
      <FormLabel htmlFor={`${kind}-title`}>{config.label}</FormLabel>
      <Input id={`${kind}-title`} maxLength={100} value={title} onChange={e => setTitle(e.target.value)} placeholder={config.placeholder} />
      <div className={kind === "loans" ? "records-two-fields" : undefined}>
        <div><FormLabel htmlFor={`${kind}-amount`}>{kind === "loans" ? "مبلغ هر قسط" : kind === "incomes" ? "مبلغ دریافتی" : "مبلغ"} <em>تومان</em></FormLabel>
          <AmountInput id={`${kind}-amount`} value={amount} onChange={setAmount} /></div>
        {kind === "loans" && <div><FormLabel htmlFor="loan-months">ماه‌های باقی‌مانده</FormLabel><AmountInput id="loan-months" value={months} onChange={setMonths} placeholder="مثلاً ۱۲" /></div>}
      </div>
      <PersianDatePicker label={config.date} value={date} onChange={setDate} />
      {kind === "loans" && <p className="records-note">هر ماه یک قسط؛ تعداد ماه‌ها شامل اولین قسط است. روزهای ناموجود به آخرین روز ماه منتقل می‌شوند.</p>}
      {kind === "incomes" && <p className="records-note">این مبلغ فقط پس از تأیید دریافت به موجودی امروز اضافه می‌شود؛ تایم‌لاین تاریخ برنامه‌ریزی‌شده را هم در نظر می‌گیرد.</p>}
      {edit && <p className="records-note">{kind === "loans" && "paid" in edit && Object.keys(edit.paid || {}).length ? "ویرایش مبلغ بر اقساط تأییدشده هم اثر دارد. شمارهٔ قسط‌های تأییدشده حفظ می‌شود." : "تاریخ واقعی تراکنش تأییدشده با ویرایش سررسید تغییر نمی‌کند."}</p>}
      <div className="records-form-actions"><button type="submit" className="records-primary">{edit ? "ذخیره تغییرات" : config.action}</button>
        {edit && <button type="button" className="records-quiet" onClick={onSaved}>لغو ویرایش</button>}
      </div>
    </form>
  </FormPanel>;
}
