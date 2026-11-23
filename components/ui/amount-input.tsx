"use client";

import { Input } from "./input";
import { formatNumber } from "@/lib/formatters";
import { latinDigits } from "@/lib/finance/record-actions";

type Props = { id: string; value: string; onChange: (value: string) => void; placeholder?: string };
export function AmountInput({ id, value, onChange, placeholder = "مبلغ را وارد کنید" }: Props) {
  return <Input id={id} inputMode="numeric" autoComplete="off" value={value} placeholder={placeholder}
    onChange={event => {
      const raw = latinDigits(event.target.value).replace(/[,٬]/g, "");
      if (raw === "") onChange("");
      else if (/^\d+$/.test(raw) && Number.isSafeInteger(+raw)) onChange(formatNumber(+raw));
      else onChange(latinDigits(event.target.value).replace(/[0-9]/g, n => "۰۱۲۳۴۵۶۷۸۹"[+n]));
    }} />;
}
