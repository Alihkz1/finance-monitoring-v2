import Link from "next/link";
export function LandingCta() {
  return (
    <section className="shell final-cta">
      <p className="eyebrow">یک شروع کوچک، یک تصویر روشن‌تر</p>
      <h2>برای فردای پولت،<br />امروز برنامه داشته باش.</h2>
      <Link prefetch={false} className="button primary" href="/">ورود به کش زیاد <span aria-hidden="true">←</span></Link>
      <p>بدون نصب، بدون ثبت‌نام.</p>
    </section>
  );
}
