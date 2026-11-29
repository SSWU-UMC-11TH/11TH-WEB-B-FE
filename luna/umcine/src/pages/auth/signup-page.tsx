import { Link, useNavigate } from '@tanstack/react-router'
import { SignupForm } from './signup-form'

export default function SignupPage() {
  const navigate = useNavigate()
  return <SignupForm
    onSuccess={() => navigate({ to: "/login", replace: true })}
    loginLink={(className, children) => <Link to="/login" className={className}>{children}</Link>}
  />
}
