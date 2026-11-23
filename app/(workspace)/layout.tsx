import type { ReactNode } from "react";
import "../navigation.css";
import "../dashboard.css";
import "../storage.css";
import "../records.css";
import "../form-controls.css";
import "../timeline.css";
import "../spending.css";
import "../today-events.css";
import { TodayEventsReminder } from "@/components/navigation/today-events-reminder";
import { FinanceProvider } from "@/components/storage/finance-provider";
import { DesktopHeader } from "@/components/navigation/desktop-header";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { NightBackground } from "@/components/background/night-background";
export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <div className="app-shell"><NightBackground /><FinanceProvider><DesktopHeader /><header className="mobile-theme-header"><span>کش زیاد</span><ThemeToggle /></header>{children}<MobileNavigation /><TodayEventsReminder /></FinanceProvider></div>;
}
