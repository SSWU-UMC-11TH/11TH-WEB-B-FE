'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LoginForm } from '../../../src/pages/auth/login-page'
import { SignupForm } from '../../../src/pages/auth/signup-page'

export function Login() {
  const router = useRouter()
  return <LoginForm
    onSuccess={() => router.replace('/')}
    signupLink={(className, children) => <Link href="/signup" className={className}>{children}</Link>}
  />
}

export function Signup() {
  const router = useRouter()
  return <SignupForm
    onSuccess={() => router.replace('/login')}
    loginLink={(className, children) => <Link href="/login" className={className}>{children}</Link>}
  />
}
