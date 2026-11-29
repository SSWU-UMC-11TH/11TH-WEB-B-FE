'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { useAuthStore } from '../../../src/stores/auth-store'

const getAccessToken = () => useAuthStore.getState().accessToken
const getServerSnapshot = () => undefined

export default function AccountRoute({ children, mode }: { children: ReactNode; mode: 'member' | 'guest' }) {
  const router = useRouter()
  const accessToken = useSyncExternalStore(useAuthStore.subscribe, getAccessToken, getServerSnapshot)
  const redirectTo = accessToken === undefined
    ? null
    : mode === 'member' && !accessToken
      ? '/login'
      : mode === 'guest' && accessToken
        ? '/'
        : null

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo)
  }, [redirectTo, router])

  if (accessToken === undefined || redirectTo) {
    return <main className="mx-auto w-full max-w-[1200px] px-5 py-7" role="status">로그인 상태를 확인하는 중이에요.</main>
  }

  return children
}
