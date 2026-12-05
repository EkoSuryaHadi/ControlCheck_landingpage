'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react'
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
    <main className="relative z-10 mx-auto flex min-h-[82vh] max-w-lg items-center px-4 py-16 sm:px-6">
      <div className="relative w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-8 shadow-glass backdrop-blur-2xl sm:p-10">
        {/* Soft radial glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900 mb-6"
          >
            <ArrowLeft size={14} /> Back to studio
          </Link>

          <div className="flex items-center justify-between">
            <span className="badge">
              <Lock size={12} className="text-indigo-600" />
              <span>CLIENT & ADMIN PORTAL</span>
            </span>
            <span className="text-[11px] font-mono font-medium text-emerald-600 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              ENCRYPTED
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
            Sign in to KurvaUp
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Access project telemetry, model calibration, and telemetry logs.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                Work Email
              </label>
              <div className="relative">
                <input
                  className="input pl-10"
                  type="email"
                  placeholder="name@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                Authorized Password
              </label>
              <div className="relative">
                <input
                  className="input pl-10"
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2"
            >
              {loading ? (
                <span>Authenticating credentials...</span>
              ) : (
                <>
                  <span>Sign In to Console</span>
                  <ArrowUpRight size={16} />
                </>
              )}
            </button>

            {message && (
              <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-700 font-medium">
                {message}
              </div>
            )}
          </form>

          {/* Footer security tag */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-slate-400" />
              <span>Multi-Tenant Enterprise Isolation</span>
            </span>
            <Link href="/submit-idea" className="text-indigo-600 hover:underline">
              Request access
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
