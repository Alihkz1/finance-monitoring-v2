import type { ComponentPropsWithRef } from "react";

export function Textarea({ className = "", ...props }: ComponentPropsWithRef<"textarea">) {
  return <textarea {...props} className={`form-input form-textarea ${className}`} />;
}
