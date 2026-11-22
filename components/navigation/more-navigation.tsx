import { NavigationIcon } from "./navigation-icon";

export function MoreNavigation() {
  return (
    <details className="navigation-more">
      <summary className="navigation-link" aria-label="بیشتر" title="بیشتر">
        <NavigationIcon path="M4 12h.01M12 12h.01M20 12h.01" />
        <span className="navigation-label">بیشتر</span>
      </summary>
      <div className="navigation-more-panel">
        {/* Data actions are enabled when their storage workflows are migrated. */}
        <button type="button" disabled title="هنوز منتقل نشده است">
          <NavigationIcon path="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" />دریافت بک آپ
        </button>
        <button type="button" disabled title="هنوز منتقل نشده است">
          <NavigationIcon path="M12 16V4m-4 4 4-4 4 4M4 16v5h16v-5" />بازیابی فایل
        </button>
        <button type="button" className="navigation-delete" disabled title="هنوز منتقل نشده است">
          <NavigationIcon path="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15" />حذف همهٔ اطلاعات
        </button>
      </div>
    </details>
  );
}
