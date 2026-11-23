import type { ReactNode } from "react";
export function FormPanel({ step, title, children, id }: { id?: string; step: string; title: string; children: ReactNode }) {
  return <section id={id} className="records-panel records-form-panel"><div className="records-panel-title"><span className="records-step">{step}</span><h2>{title}</h2></div>{children}</section>;
}
