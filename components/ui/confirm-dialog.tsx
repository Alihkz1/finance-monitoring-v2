"use client";
import { useEffect, useId, useRef } from "react";
export function ConfirmDialog({ open, title, description, confirmLabel, onConfirm, onCancel }: {
  open: boolean; title: string; description: string; confirmLabel: string; onConfirm: () => void; onCancel: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);
  return <dialog ref={dialog} className="confirm-dialog" aria-labelledby={titleId} aria-describedby={descriptionId}
    onCancel={event => { event.preventDefault(); onCancel(); }} onClose={onCancel}>
    <h2 id={titleId}>{title}</h2><p id={descriptionId}>{description}</p>
    <div className="confirm-dialog-actions"><button type="button" className="confirm-dialog-cancel" autoFocus onClick={onCancel}>انصراف</button><button type="button" className="confirm-dialog-accept" onClick={onConfirm}>{confirmLabel}</button></div>
  </dialog>;
}
