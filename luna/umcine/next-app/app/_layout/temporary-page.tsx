import type { ReactNode } from 'react'

export default function TemporaryPage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 py-7">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="mt-2">라우팅 확인용 임시 페이지입니다.</p>
      {children}
    </main>
  )
}
