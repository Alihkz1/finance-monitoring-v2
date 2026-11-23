"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationItems, desktopNavigationItems } from "./navigation-items";
import { NavigationIcon } from "./navigation-icon";
import { MoreNavigation } from "./more-navigation";

export function NavigationLinks({ desktop = false }: { desktop?: boolean }) {
  const pathname = usePathname();

  return (
    <>
      {(desktop ? desktopNavigationItems : navigationItems).map(({ href, label, icon }) => (
        <Link key={href} href={href} scroll={href !== "/timeline"} className="navigation-link"
          aria-current={pathname === href ? "page" : undefined}
          aria-label={label} title={label}>
          <NavigationIcon path={icon} />
          <span className="navigation-label">{label}</span>
        </Link>
      ))}
      <MoreNavigation key={pathname} />
    </>
  );
}
