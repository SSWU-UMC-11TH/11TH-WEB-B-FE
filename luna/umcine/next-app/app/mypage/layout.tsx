import type { ReactNode } from 'react'
import AccountRoute from '../_layout/account-route'

export default function MyPageLayout({ children }: { children: ReactNode }) {
  return <AccountRoute mode="member">{children}</AccountRoute>
}
