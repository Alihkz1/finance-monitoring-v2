import { NavigationLinks } from "./navigation-links";

export function DesktopHeader() {
  return (
    <header className="desktop-header" dir="rtl">
      <nav className="desktop-navigation" aria-label="منوی اصلی">
        <NavigationLinks />
      </nav>
    </header>
  );
}
