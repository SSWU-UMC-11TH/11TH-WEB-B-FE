"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../../utils/cn";

const navClass = "order-last flex w-full items-center gap-4 sm:order-none sm:w-auto";
const linkClass = "text-sm text-[#606774] transition-colors hover:text-[#17191e]";
const activeClass = "font-bold text-[#17191e]";

const NAV_ITEMS = [
  { href: "/", label: "영화", activeClass },
  { href: "/search", label: "검색", activeClass },
  { href: "/mypage", label: "내 정보", activeClass: `${activeClass} underline underline-offset-4` },
] as const;

function isActivePath(pathname: string, href: string) {
  // "/"는 모든 경로의 앞부분이라 정확히 일치할 때만 활성으로 봐요.
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// TanStack Router의 activeProps 대신 usePathname으로 현재 경로를 읽어 활성 메뉴를 표시해요.
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className={navClass}>
      {NAV_ITEMS.map((item) => {
        const isActive = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(linkClass, isActive && item.activeClass)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function HeaderNavFallback() {
  return (
    <nav className={navClass}>
      {NAV_ITEMS.map((item) => (
        <Link key={item.href} href={item.href} className={linkClass}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
