'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { useMeQuery } from '../../../src/hooks/use-me-query'
import { authPersistence, useAuthStore } from '../../../src/stores/auth-store'
import { getApiErrorMessage } from '../../../src/utils/api-error-message'

const subscribe = (listener: () => void) => authPersistence?.onFinishHydration(listener) ?? (() => {})
const getSnapshot = () => authPersistence?.hasHydrated() ?? true
const getServerSnapshot = () => false

export default function AccountRoute({ children, mode }: { children: ReactNode; mode: 'member' | 'guest' }) {
  const router = useRouter()
  const hydrated = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const token = useAuthStore((state) => state.accessToken)
  const member = useMeQuery(hydrated)
  const confirmed = member.isSuccess && Boolean(member.data)
  const redirectTo = !hydrated
    ? null
    : mode === 'member' && !token
      ? '/login'
      : mode === 'guest' && token && confirmed
        ? '/'
        : null

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo)
  }, [redirectTo, router])

  if (hydrated && !redirectTo && (mode === 'guest' ? !token : confirmed && token)) return children

  return (
    <main className="account-page profile-page">
      <section className="profile-layout">
        {hydrated && token && member.isError ? (
          <>
            <p role="alert">{getApiErrorMessage(member.error)}</p>
            <button type="button" className="text-[#2563eb]" onClick={() => void member.refetch()}>다시 불러오기</button>
          </>
        ) : <p role="status">로그인 상태를 확인하는 중이에요.</p>}
      </section>
    </main>
  )
}
