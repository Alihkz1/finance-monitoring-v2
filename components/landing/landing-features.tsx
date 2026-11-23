import Link from "next/link";
export function LandingFeatures() {
    return (
        <section className="section shell" id="features">
            <div className="section-heading">
                <p className="eyebrow">جزئیات کمتر از چشم می‌افتند</p>
                <h2>هر عدد، سر جای خودش.</h2>
                <p>میان پولی که داری، پولی که منتظرشی و پرداختی که در راه است، تفاوت هست. کش زیاد این تفاوت را روشن
                    می‌کند.</p>
            </div>
            <div className="feature-grid">
                <article className="feature income-feature"><span className="feature-label">۰۱ / دریافت‌ها</span>
                    <h3>درآمد آینده، موجودی امروز نیست.</h3>
                    <p>درآمدت را با تاریخ دریافت ثبت کن. تا وقتی «دریافت شد» را نزده‌ای، در فهرست درآمدهای کسب‌نشده
                        می‌ماند؛ حتی اگر موعدش گذشته باشد.</p>
                    <div className="feature-detail"><span className="status-dot"></span>برنامه‌ریزی‌شده ← دریافت‌شده</div>
                </article>
                <article className="feature bank-feature"><span className="feature-label">۰۲ / اقساط</span>
                    <h3>تمام قسط‌ها، بدون حساب ذهنی.</h3>
                    <p>مبلغ، اولین سررسید و تعداد ماه‌های باقی‌مانده را وارد کن. هر قسط در ماه خودش حساب می‌شود و
                        می‌توانی پرداخت هر کدام را جدا تأیید کنی.</p>
                    <div className="mini-installments" aria-hidden="true"><span>۱</span><span>۲</span><span
                        className="current">۳</span><span>۴</span><span>۵</span><span>…</span></div>
                </article>

                <article className="feature"><span className="feature-label">۰۴ / نمای امروز</span>
                    <h3>آنچه داری، کنار آنچه خواهی داشت.</h3>
                    <p>موجودی امروز بر اساس تراکنش‌های تأییدشده  محاسبه می‌شود. مسیر مالی، دریافت‌ها و
                        پرداخت‌های آینده را هم در نظر می‌گیرد.</p>
                    <div className="feature-detail blue">امروز واقعی‌تر؛ فردا قابل پیش‌بینی‌تر.</div>
                </article>

                <article className="feature"><span className="feature-label">۰۶ / مدیریت اطلاعات</span>
                    <h3>جزئیات تغییر می‌کنند؛ برنامه هم همین‌طور.</h3>
                    <p>عنوان، مبلغ و تاریخ رکوردها را ویرایش کن؛ وضعیت پرداخت را تأیید یا لغو کن و اقساط پرداخت‌نشده را
                        از پرداخت‌های واقعی تشخیص بده.</p><Link prefetch={false} className="inline-link" href="/records">دیدن
                            اطلاعات ثبت‌شده ←</Link>
                </article>
            </div>
        </section>
    );
}
