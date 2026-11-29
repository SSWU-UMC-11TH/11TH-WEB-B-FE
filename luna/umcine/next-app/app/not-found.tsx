import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 py-7">
      페이지를 찾을 수 없어요.
      <div className="mt-4">
        <Link href="/" className="font-semibold text-[#2563eb] underline">
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  )
}
