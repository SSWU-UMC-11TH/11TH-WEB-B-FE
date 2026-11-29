import { Link, useNavigate } from '@tanstack/react-router'
import { LoginForm } from './login-form'

export default function LoginPage() {
  const navigate = useNavigate()
  return <LoginForm
    onSuccess={() => navigate({ to: "/", replace: true })}
    signupLink={(className, children) => <Link to="/signup" className={className}>{children}</Link>}
  />
}
