import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./theme.css";
import { themeInitializationScript } from "@/lib/theme";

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
      suppressHydrationWarning
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${vazirmatn.className} h-full antialiased`}
    >
      <head><script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} /></head>
      <body className="relative isolate min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
