'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMeQuery } from '../../../src/hooks/use-me-query'
import { useAuthStore } from '../../../src/stores/auth-store'

const accountLinkClass = 'rounded-[10px] border border-[#dfe4ea] bg-white px-[14px] py-2 font-[Arial] text-[13.3333px] font-semibold leading-[normal] text-[#1d2025]'

export default function AccountActions() {
  const router = useRouter()
  const accessToken = useAuthStore((state) => state.accessToken)

  const { data: member } = useMeQuery()

  function logout() {
    useAuthStore.getState().setAccessToken(null)
    router.replace('/login')
  }

  return (
    <div className="flex items-center gap-3">
      {accessToken ? (
        <>
          <Link href="/mypage" className={accountLinkClass + ' no-underline'}>{member?.nickname ?? "내 정보"}</Link>
          <button type="button" className={'cursor-pointer ' + accountLinkClass} onClick={logout}>
            로그아웃
          </button>
        </>
      ) : (
        <>
          <Link href="/signup" className={accountLinkClass + ' no-underline'}>회원가입</Link>
          <Link
            href="/login"
            className="rounded-[10px] border-0 bg-[#2563eb] px-[18px] py-2 font-[Arial] text-[13.3333px] font-semibold leading-[normal] text-white no-underline"
          >
            로그인
          </Link>
        </>
      )}
    </div>
  )
}
