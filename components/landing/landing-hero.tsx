import Link from "next/link";
export function LandingHero() {
  return (
<section className="hero shell">
            <div className="hero-copy">
                <p className="eyebrow"><span></span>برای تصمیم‌های روشن‌تر</p>
                <h1>قبل از خرج کردن،<br />ببین چقدر <span>میمونه!</span></h1>
                <p className="lead">از پس‌انداز امروز تا قسط ماه بعد؛ درآمدها و پرداخت‌هایت را کنار هم ببین و بدان در هر
                    تاریخ، چه مبلغی برایت باقی می‌ماند.</p>
                <div className="hero-actions"><Link prefetch={false} className="button primary" href="/">ورود به کش زیاد <span aria-hidden="true">←</span></Link></div>
                <p className="hero-note">بدون ثبت‌نام · تقویم شمسی</p>
            </div>
            <div className="preview" aria-label="نمونهٔ نمایشی مسیر مالی">
                <div className="preview-top"><span className="preview-dots"
                        aria-hidden="true"><i></i><i></i><i></i></span><span>یک نگاه به آینده</span><span
                        className="demo-label">نمونهٔ نمایشی</span></div>
                <div className="preview-balance"><span>پس‌انداز در تاریخ مبنا</span>
                    <div>۲۵٬۰۰۰٬۰۰۰ <small>تومان</small></div>
                    <p>۱ آذر ۱۴۰۵</p>
                </div>
                <div className="preview-date">۵ آذر ۱۴۰۵</div>
                <div className="demo-row income"><span className="demo-icon" aria-hidden="true">↓</span>
                    <div><span className="badge">درآمد</span>
                        <h3>واریز حقوق</h3>
                    </div><strong>+ ۱۵٬۰۰۰٬۰۰۰<small>تومان</small></strong>
                </div>
                <div className="demo-row bank"><span className="demo-icon" aria-hidden="true">↑</span>
                    <div><span className="badge">قسط بانکی</span>
                        <h3>قسط وام · ۳ از ۱۲</h3>
                    </div><strong>− ۳٬۰۰۰٬۰۰۰<small>تومان</small></strong>
                </div>
                <div className="demo-row expense"><span className="demo-icon" aria-hidden="true">↑</span>
                    <div><span className="badge">هزینه</span>
                        <h3>اجارهٔ خانه</h3>
                    </div><strong>− ۷٬۰۰۰٬۰۰۰<small>تومان</small></strong>
                </div>
                
                <div className="demo-total"><span>مانده پس از رویدادهای این روز</span><strong>۳۰٬۰۰۰٬۰۰۰
                        <small>تومان</small></strong></div>
            </div>
        </section>
  );
}
