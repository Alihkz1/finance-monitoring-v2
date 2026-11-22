import type { ComponentPropsWithRef } from "react";

export function FormLabel({ className = "", ...props }: ComponentPropsWithRef<"label">) {
  return <label {...props} className={`form-label ${className}`} />;
}
