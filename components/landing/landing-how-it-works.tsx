import Link from "next/link";
export function LandingHowItWorks() {
  return (
<section className="section shell how" id="how">
            <div>
                <p className="eyebrow">سه قدم ساده</p>
                <h2>از «چقدر دارم؟»<br />تا «چقدر می‌ماند؟»</h2><Link prefetch={false} className="button secondary" href="/">ورود به کش زیاد <span aria-hidden="true">←</span></Link>
            </div>
            <ol className="steps">
                <li><span>۱</span>
                    <div>
                        <h3>نقطهٔ شروع را مشخص کن</h3>
                        <p>پس‌انداز، تاریخ مبنا  را وارد کن.</p>
                    </div>
                </li>
                <li><span>۲</span>
                    <div>
                        <h3>رویدادهای مالی را بچین</h3>
                        <p>درآمدها، هزینه‌ها و اقساط را با تاریخ شمسی اضافه کن.</p>
                    </div>
                </li>
                <li><span>۳</span>
                    <div>
                        <h3>با اطلاعات تازه تصمیم بگیر</h3>
                        <p>ماندهٔ هر تاریخ را ببین، تراکنش‌ها را تأیید کن و خرج‌هایت را ثبت کن.</p>
                    </div>
                </li>
            </ol>
        </section>
  );
}
