import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import AccountActions from './account-actions'
import { ActiveMenu, Menu } from './menu'

export default function Header() {
  return (
    <header className="border-b border-[#e6e9ee] bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 p-4 min-[641px]:px-6 min-[641px]:py-5">
        <div className="flex flex-wrap items-center gap-4 min-[641px]:gap-9">
          <Link
            href="/"
            className="m-0 flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-inherit no-underline"
            aria-label="UMCine 영화 목록으로 이동"
          >
            <Image src="/icons/span.mark.svg" alt="" width={24} height={24} className="size-6" unoptimized loading="eager" />
            <Image src="/icons/UMCine.svg" alt="UMCine" width={108} height={24} className="h-6 w-auto" unoptimized loading="eager" />
          </Link>

          <Suspense fallback={<Menu />}>
            <ActiveMenu />
          </Suspense>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="flex size-11 items-center justify-center rounded-[10px] border border-[#e6e9ee] bg-white no-underline"
            aria-label="영화 검색"
          >
            <Image className="size-[18px]" src="/icons/search.svg" alt="" width={18} height={18} unoptimized loading="eager" />
          </Link>
          <AccountActions />
        </div>
      </div>
    </header>
  )
}
