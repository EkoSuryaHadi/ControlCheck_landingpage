'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) return setMessage(error.message)
    const requestedNext = new URLSearchParams(window.location.search).get('next') || '/admin/dashboard'
    const isSafeRelativePath = requestedNext.startsWith('/') && !requestedNext.startsWith('//')
    const safeNext = isSafeRelativePath ? requestedNext : '/admin/dashboard'
    const next = safeNext === '/admin' ? '/admin/dashboard' : safeNext
    router.push(next)
    router.refresh()
  }

  return (
    <main id="main-content" className="mx-auto w-full max-w-lg px-5 py-[clamp(48px,8vw,120px)] text-lg sm:px-10">
      <h1 className="display text-[clamp(36px,4.6vw,56px)]">Sign in to KurvaUp</h1>
      <p className="mt-5 text-mute">For clients and the KurvaUp team.</p>

      <form onSubmit={submit} className="mt-10 space-y-6 border-t-2 border-black pt-8">
        <div>
          <label htmlFor="login-email" className="field-label">
            Work email
          </label>
          <input
            id="login-email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="login-password" className="field-label">
            Password
          </label>
          <input
            id="login-password"
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>

        {message && (
          <p role="alert" className="font-semibold text-[#b3261e]">
            {message}
          </p>
        )}
      </form>

      <p className="mt-8 text-mute">
        Forgot your password? Contact your KurvaUp admin. No account yet?{' '}
        <Link href="/submit-idea" className="font-semibold text-black underline underline-offset-4">
          Request access
        </Link>
      </p>
    </main>
  )
}
