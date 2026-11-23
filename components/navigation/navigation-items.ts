export const navigationItems = [
  { href: "/timeline", label: "تایم لاین", icon: "M6 3v18M3 6h6M6 12h12M15 9l3 3-3 3M3 18h6" },
  { href: "/records", label: "رویداد ها", icon: "M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1" },
  { href: "/", label: "داشبورد", icon: "m3 11 9-8 9 8M5 9v12h14V9M9 21v-7h6v7" },
  { href: "/spending", label: "خرج‌های انجام‌شده", icon: "M5 3h14v18l-3-2-4 2-4-2-3 2zM8 7h8M8 11h8M8 15h4" },
] as const;

export const desktopNavigationItems = [navigationItems[2], navigationItems[1], navigationItems[0], navigationItems[3]];
