import { ThemeToggle } from "@/components/theme/theme-toggle";
import Link from "next/link";
export function LandingHeader() {
  return (
<header className="landing-nav shell"><Link prefetch={false} className="wordmark" href="/landing"><span className="brand-name">کش زیاد</span><span className="brand-caption">برنامه‌ریز
                مالی شخصی</span></Link>
        <nav aria-label="منوی اصلی"><a href="#features">امکانات</a><a href="#how">روش کار</a></nav><Link prefetch={false} className="button secondary compact" href="/">ورود به کش زیاد <span aria-hidden="true">←</span></Link>
    <ThemeToggle /></header>
  );
}
