"use client";

import { useId } from "react";
import { formatInteger } from "@/lib/formatters";
import P from "@/lib/finance/planner";
import type { PersianDate } from "@/lib/storage/finance-data";
import { Select } from "./select";

const months = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
export function PersianDatePicker({ value, onChange, label, disabled = false }: {
  value: PersianDate; onChange: (value: PersianDate) => void; label: string; disabled?: boolean;
}) {
  const id = useId();
  function change(index: number, selected: number) {
    const next = [...value] as PersianDate;
    next[index] = selected;
    next[2] = Math.min(next[2], P.days(next[0], next[1]));
    onChange(next);
  }
  return <div className="form-date-field">
    <span id={id} className="form-label">{label}</span>
    <div className="form-date-picker" role="group" aria-labelledby={id}>
      {[2, 1, 0].map(index => {
        const label = index === 2 ? "روز" : index === 1 ? "ماه" : "سال";
        const values = index === 2 ? Array.from({ length: P.days(value[0], value[1]) }, (_, i) => i + 1)
          : index === 1 ? Array.from({ length: 12 }, (_, i) => i + 1) : Array.from({ length: 401 }, (_, i) => i + 1200);
        return <Select key={index} name={id} label={label} disabled={disabled} value={String(value[index])}
          onChange={selected => change(index, Number(selected))}
          options={values.map(n => ({ value: String(n), label: index === 1 ? months[n - 1] : formatInteger(n) }))} />;
      })}
    </div>
  </div>;
}
