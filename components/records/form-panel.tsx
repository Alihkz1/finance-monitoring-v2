import type { ReactNode } from "react";
export function FormPanel({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return <section className="records-panel records-form-panel"><div className="records-panel-title"><span className="records-step">{step}</span><h2>{title}</h2></div>{children}</section>;
}
