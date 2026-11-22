"use client";

export type SelectOption = { value: string; label: string; disabled?: boolean };
type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  label: string;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  invalid?: boolean;
  describedBy?: string;
};

/** Controlled single selection with a below-field dropdown and native keyboard buttons. */
export function Select({ value, onChange, options, label, placeholder = "انتخاب کنید", disabled, name, invalid, describedBy }: SelectProps) {
  const selected = options.find(option => option.value === value);
  return <details name={name} className="form-select" onToggle={event => {
    if (!event.currentTarget.open) return;
    const menu = event.currentTarget.querySelector<HTMLElement>(".form-select-options");
    const active = menu?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (menu && active) menu.scrollTop = active.offsetTop - menu.clientHeight / 2 + active.offsetHeight / 2;
  }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; }}
    onKeyDown={event => {
      const root = event.currentTarget;
      const summary = root.querySelector("summary");
      if (event.key === "Escape") { event.preventDefault(); root.open = false; summary?.focus(); }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) || disabled) return;
      event.preventDefault(); root.open = true;
      const buttons = [...root.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
      if (!buttons.length) return;
      const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1
        : index < 0 ? Math.max(0, buttons.findIndex(button => button.getAttribute("aria-pressed") === "true"))
        : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
    }}>
    <summary aria-label={`${label}: ${selected?.label || placeholder}`} aria-disabled={disabled || undefined}
      aria-invalid={invalid || undefined} aria-describedby={describedBy} tabIndex={disabled ? -1 : 0}
      onClick={event => { if (disabled) event.preventDefault(); }}>{selected?.label || placeholder}</summary>
    <div className="form-select-options" role="group" aria-label={label}>
      {options.map(option => <button key={option.value} type="button" disabled={disabled || option.disabled}
        aria-pressed={option.value === value} onClick={event => {
          onChange(option.value);
          const root = event.currentTarget.closest("details");
          if (root) { root.open = false; root.querySelector("summary")?.focus(); }
        }}>{option.label}</button>)}
    </div>
  </details>;
}
