import { Login } from '../_account/auth-forms'
import AccountRoute from '../_layout/account-route'

export default function LoginPage() {
  return <AccountRoute mode="guest"><Login /></AccountRoute>
}
