"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import { useFinance } from "@/components/storage/finance-provider";
import { NavigationIcon } from "./navigation-icon";

export function MoreNavigation() {
  const store = useFinance();
  const input = useRef<HTMLInputElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmation, setConfirmation] = useState<{ kind: "delete" } | { kind: "import"; text: string } | null>(null);
  useEffect(() => {
    const close = () => { if (details.current) details.current.open = false; };
    const outside = (event: PointerEvent) => { if (!details.current?.contains(event.target as Node)) close(); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && details.current?.open) { close(); details.current.querySelector("summary")?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, { passive: true });
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); window.removeEventListener("resize", close); window.removeEventListener("scroll", close); };
  }, []);
  function run(action: () => void, success: string) {
    try { action(); setFailed(false); setMessage(success); }
    catch (error) { setFailed(true); setMessage(error instanceof Error ? error.message : "عملیات انجام نشد."); }
    if (details.current) details.current.open = false;
  }
  return (
    <>
    <details ref={details} className="navigation-more">
      <summary className="navigation-link" aria-label="بیشتر" title="بیشتر">
        <NavigationIcon path="M4 12h.01M12 12h.01M20 12h.01" />
        <span className="navigation-label">بیشتر</span>
      </summary>
      <div className="navigation-more-panel">

        <button type="button" disabled={!store.ready || !store.data || busy} onClick={() => run(store.exportBackup, "فایل پشتیبان آماده شد؛ دریافت آن را در مرورگر بررسی کنید.")}>
          <NavigationIcon path="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" />دریافت بک آپ
        </button>
        <button type="button" disabled={!store.ready || busy} onClick={() => input.current?.click()}>
          <NavigationIcon path="M12 16V4m-4 4 4-4 4 4M4 16v5h16v-5" />بازیابی فایل
        </button>
        <button type="button" className="navigation-delete" disabled={!store.ready || busy} onClick={() => {
          setConfirmation({ kind: "delete" });
          if (details.current) details.current.open = false;
        }}>
          <NavigationIcon path="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15" />حذف همهٔ اطلاعات
        </button>
      </div>
    </details>
    <Input ref={input} type="file" accept="application/json,.json" hidden onChange={async event => {
      const field = event.currentTarget;
      const file = field.files?.[0];
      if (!file) return;
      setBusy(true);
      try {
        if (file.size > 10 * 1024 * 1024) throw Error("حجم فایل نباید بیشتر از ۱۰ مگابایت باشد.");
        const text = await file.text();
        const { parseBackup } = await import("@/lib/storage/finance-data");
        parseBackup(text);
        setConfirmation({ kind: "import", text });
        if (details.current) details.current.open = false;
      } catch (error) {
        setFailed(true);
        setMessage(error instanceof Error ? error.message : "فایل معتبر نیست.");
      } finally { field.value = ""; setBusy(false); }
    }} />
    <ConfirmDialog open={confirmation !== null}
      title={confirmation?.kind === "delete" ? "حذف همهٔ اطلاعات" : "بازیابی فایل"}
      description={confirmation?.kind === "delete" ? "تمام اطلاعات کش زیاد حذف شود؟ برای بازیابی به فایل پشتیبان نیاز دارید." : "اطلاعات فعلی با اطلاعات این فایل جایگزین شود؟"}
      confirmLabel={confirmation?.kind === "delete" ? "حذف همه" : "بازیابی"}
      onCancel={() => setConfirmation(null)}
      onConfirm={() => {
        if (!confirmation) return;
        if (confirmation.kind === "delete") run(store.deleteAll, "تمام اطلاعات برنامه حذف شد.");
        else run(() => store.importBackup(confirmation.text), "فایل با موفقیت بازیابی شد.");
        setConfirmation(null);
      }} />
    {message && createPortal(<div className={`storage-notice ${failed ? "is-error" : ""}`} role={failed ? "alert" : "status"}>
      {message}<button type="button" onClick={() => setMessage("")} aria-label="بستن پیام">×</button>
    </div>, document.body)}
    </>
  );
}
