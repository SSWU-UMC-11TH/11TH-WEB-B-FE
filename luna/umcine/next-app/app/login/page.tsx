import AccountRoute from '../_layout/account-route'
import TemporaryPage from '../_layout/temporary-page'

export default function LoginPage() {
  return (
    <AccountRoute mode="guest">
      <TemporaryPage title="로그인" />
    </AccountRoute>
  )
}
