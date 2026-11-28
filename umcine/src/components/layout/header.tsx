import { Suspense } from "react";
import Link from "next/link";
import { MovieIcon, SearchIcon } from "../icons";
import { HeaderNav, HeaderNavFallback } from "./header-nav";

// 헤더는 상호작용이 없어 Server Component로 두고, 현재 경로가 필요한 메뉴만 Client Component로 분리해요.
export function Header() {
  return (
    <header className="border-b border-[#e9ecef] bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4 md:gap-x-10 md:px-20 md:py-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold text-[#17191e]">
          <MovieIcon width={20} height={20} />
          UMCine
        </Link>

        {/* 동적 경로에서는 빌드할 때 현재 경로를 알 수 없어요. 그동안 활성 표시 없는 메뉴를 보여 줘요. */}
        <Suspense fallback={<HeaderNavFallback />}>
          <HeaderNav />
        </Suspense>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/search"
            aria-label="영화 검색"
            className="hidden h-10 w-10 items-center justify-center rounded-lg border border-[#e3e6eb] text-[#606774] transition-colors hover:bg-[#f8f9fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:flex"
          >
            <SearchIcon width={22} height={22} />
          </Link>
          <Link
            href="/login"
            className="flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#2563eb] px-4 text-sm font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
          >
            로그인
          </Link>
        </div>
      </div>
    </header>
  );
}
