import Link from "next/link";
export function LandingFooter() {
  return (
    <footer className="shell landing-footer"><Link prefetch={false} className="wordmark" href="/landing">کش زیاد</Link><span>با آگاهی خرج
      کن.</span><Link prefetch={false} href="/">ورود به کش زیاد <span aria-hidden="true">←</span></Link></footer>
  );
}
