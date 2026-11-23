import type { Metadata } from "next";
import { NightSky } from "@/components/background/night-sky";
import "./landing.css";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingPrinciples } from "@/components/landing/landing-principles";
import { LandingFeatures } from "@/components/landing/landing-features";
import { LandingHowItWorks } from "@/components/landing/landing-how-it-works";
import { LandingFaq } from "@/components/landing/landing-faq";
import { LandingCta } from "@/components/landing/landing-cta";
import { LandingFooter } from "@/components/landing/landing-footer";
export const metadata: Metadata = {
  title: "کش زیاد | فردای پولت را روشن ببین",
  description: "برنامه‌ریزی پس‌انداز، درآمد، هزینه و اقساط با تقویم شمسی. امروز را ببین، برای فردا تصمیم بگیر.",
  alternates: { canonical: "/landing" },
  openGraph: { title: "کش زیاد | فردای پولت را روشن ببین", description: "برنامه‌ریز مالی شخصی با تقویم شمسی", locale: "fa_IR", type: "website" },
};
export default function LandingPage() {
  return <div className="landing-page"><NightSky idPrefix="landing" /><a className="skip" href="#main">رفتن به محتوا</a>
    <LandingHeader />
    <main id="main"><LandingHero /><LandingPrinciples /><LandingFeatures /><LandingHowItWorks /><LandingFaq /><LandingCta /></main>
    <LandingFooter />
  </div>;
}
