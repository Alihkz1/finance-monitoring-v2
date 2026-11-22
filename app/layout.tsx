import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./navigation.css";
import "./dashboard.css";
import "./storage.css";
import "./records.css";
import "./form-controls.css";
import { FinanceProvider } from "@/components/storage/finance-provider";
import { DesktopHeader } from "@/components/navigation/desktop-header";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { NightBackground } from "@/components/background/night-background";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Cash Ziad",
  description: "Personal finance monitoring",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${vazirmatn.className} h-full antialiased`}
    >
      <body className="relative isolate min-h-full flex flex-col">
        <NightBackground />
        <FinanceProvider>
        <DesktopHeader />
        {children}
        <MobileNavigation />
        </FinanceProvider>
      </body>
    </html>
  );
}
