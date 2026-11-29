'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '../../../src/utils/cn'

const menuClass = 'cursor-pointer border-0 bg-transparent p-0 font-umcine text-[14px] leading-none no-underline'
const activeMenuClass = 'font-bold text-[#1d2025] underline decoration-[#1d2025] decoration-1 underline-offset-4'
const inactiveMenuClass = 'font-semibold text-[#667085]'

const links = [
  { href: '/', label: '영화' },
  { href: '/search', label: '검색' },
  { href: '/mypage', label: '내 정보' },
]

export function Menu({ pathname }: { pathname?: string }) {
  return (
    <nav className="flex items-center gap-5" aria-label="주요 메뉴">
      {links.map(({ href, label }) => {
        const active = pathname === href || (href !== '/' && pathname?.startsWith(href + '/'))

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(menuClass, active ? activeMenuClass : inactiveMenuClass)}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

export function ActiveMenu() {
  return <Menu pathname={usePathname()} />
}
