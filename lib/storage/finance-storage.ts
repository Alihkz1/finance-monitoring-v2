import { emptyFinanceData, parseFinanceData, parseBackup, STORAGE_KEY, type FinanceData } from "./finance-data";

/** Browser storage adapter; isolated from React so writes and failure paths can be tested. */
export class FinanceStorage {
  private current: FinanceData | null = null;
  private version: string | null = null;
  private loaded = false;
  private blocked = false;
  constructor(private readonly getStorage: () => Pick<Storage, "getItem" | "setItem" | "removeItem">) {}

  load(): FinanceData {
    try {
      const raw = this.getStorage().getItem(STORAGE_KEY);
      if (this.loaded && !this.blocked && raw === this.version && this.current) return this.current;
      const data = raw === null ? emptyFinanceData() : parseFinanceData(JSON.parse(raw));
      this.version = raw;
      this.loaded = true;
      this.blocked = false;
      this.current = data;
      return data;
    } catch {
      this.loaded = true;
      this.blocked = true;
      throw Error("خواندن اطلاعات ممکن نیست. اطلاعات قبلی حفظ شده است؛ فایل معتبر بازیابی کنید یا حذف همه را تأیید کنید.");
    }
  }
  private assertCurrent() {
    if (!this.loaded || this.blocked) throw Error("ابتدا اطلاعات ذخیره‌شده را بازیابی کنید.");
    if (this.getStorage().getItem(STORAGE_KEY) !== this.version) throw Error("اطلاعات در صفحهٔ دیگری تغییر کرده است. صفحه را تازه کنید.");
  }
  save(next: FinanceData, replace = false, expected?: FinanceData): FinanceData {
    if (!this.loaded) throw Error("اطلاعات هنوز بارگذاری نشده است.");
    const valid = parseFinanceData(next);
    if (!replace) {
      this.assertCurrent();
      if (expected && expected !== this.current) throw Error("اطلاعات تغییر کرده است؛ دوباره تلاش کنید.");
    }
    const raw = JSON.stringify(valid);
    try { this.getStorage().setItem(STORAGE_KEY, raw); }
    catch { throw Error("ذخیره انجام نشد؛ فضای مرورگر یا مجوز ذخیره‌سازی را بررسی کنید."); }
    this.version = raw;
    this.blocked = false;
    this.current = valid;
    return valid;
  }
  backup(): string {
    this.assertCurrent();
    const data = this.version === null ? emptyFinanceData() : parseFinanceData(JSON.parse(this.version));
    return JSON.stringify({ app: "cash-ziad", version: 1, exportedAt: new Date().toISOString(), data }, null, 2);
  }
  restore(text: string): FinanceData { return this.save(parseBackup(text), true); }
  deleteAll(): FinanceData {
    if (!this.loaded) throw Error("اطلاعات هنوز بارگذاری نشده است.");
    try { this.getStorage().removeItem(STORAGE_KEY); }
    catch { throw Error("حذف اطلاعات انجام نشد؛ مجوز ذخیره‌سازی مرورگر را بررسی کنید."); }
    this.version = null;
    this.blocked = false;
    this.current = emptyFinanceData();
    return this.current;
  }
}
