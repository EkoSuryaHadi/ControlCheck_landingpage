'use client'

import { FormEvent, Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Lightbulb, Send } from 'lucide-react'
import { products } from '@/data/products'
import { trackEvent } from '@/lib/analytics'

type IntakeIntent = 'briefing' | 'early-access' | 'challenge'

const INTENT_OPTIONS: Array<{ id: IntakeIntent; label: string; hint: string }> = [
  {
    id: 'briefing',
    label: 'Executive Briefing',
    hint: 'Walk through platform capabilities for your capital project or PMO.',
  },
  {
    id: 'early-access',
    label: 'Early Access',
    hint: 'Request sandbox credentials or pilot deployment for a specific engine.',
  },
  {
    id: 'challenge',
    label: 'Custom Engine',
    hint: 'Propose a specific schedule, cost, QA/QC, or workforce automation challenge.',
  },
]

function SubmitIdeaForm() {
  const searchParams = useSearchParams()
  const productSlug = searchParams.get('product') || ''
  const matchedProduct = products.find((p) => p.slug === productSlug)

  const [intent, setIntent] = useState<IntakeIntent>(
    matchedProduct ? 'early-access' : 'briefing'
  )
  const [state, setState] = useState({
    name: '',
    email: '',
    role: '',
    problem: matchedProduct
      ? `Requesting early access / technical briefing for ${matchedProduct.name} (${matchedProduct.category}).`
      : '',
    website: '',
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (matchedProduct) {
      setIntent('early-access')
      setState((prev) => ({
        ...prev,
        problem:
          prev.problem ||
          `Requesting early access / technical briefing for ${matchedProduct.name} (${matchedProduct.category}).`,
      }))
    }
  }, [matchedProduct])

  async function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setStatus('Submitting project brief to lab...')

    const intentLabel =
      INTENT_OPTIONS.find((item) => item.id === intent)?.label || 'Executive Briefing'

    const payload = {
      name: state.name,
      email: state.email,
      role: state.role ? `[${intentLabel}] ${state.role}` : `[${intentLabel}]`,
      problem: state.problem,
      website: state.website,
    }

    const res = await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json().catch(() => ({}))
    setLoading(false)
    if (!res.ok) {
      setStatus(data.error || 'Could not submit brief.')
      return
    }
    await trackEvent('idea_submit', { path: '/submit-idea', intent })
    setSuccess(true)
    setStatus('Brief received. Our project controls engineering team will review the specifications.')
    setState({ name: '', email: '', role: '', problem: '', website: '' })
  }

  const activeIntent = INTENT_OPTIONS.find((item) => item.id === intent)

  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm sm:p-10">
      {success ? (
        <div className="py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="mt-4 text-2xl font-bold text-slate-900">Brief Received</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
            {status}
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="btn-secondary mt-6"
          >
            Submit Another Challenge
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-6">
          {/* Intent Selector */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
              Inquiry Type
            </span>
            <div
              role="group"
              aria-label="Select inquiry type"
              className="grid gap-2 sm:grid-cols-3 rounded-2xl border border-slate-200 bg-slate-50 p-1.5"
            >
              {INTENT_OPTIONS.map((opt) => {
                const active = intent === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setIntent(opt.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-white text-indigo-700 border border-slate-200 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
            {activeIntent && (
              <p className="mt-2 text-xs text-slate-500">{activeIntent.hint}</p>
            )}
          </div>

          {matchedProduct && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-4 flex items-center justify-between text-xs">
              <span className="font-semibold text-indigo-900">
                Inquiring About: <strong className="font-bold">{matchedProduct.name}</strong>
              </span>
              <span className="badge">{matchedProduct.availability}</span>
            </div>
          )}

          {/* Honeypot field for bot filtering */}
          <input
            type="text"
            name="website"
            value={state.website}
            onChange={(e) => setState({ ...state, website: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="brief-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                Your Name (Optional)
              </label>
              <input
                id="brief-name"
                className="input"
                maxLength={120}
                placeholder="e.g. Elena Rostova"
                value={state.name}
                onChange={(e) => setState({ ...state, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="brief-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                Work Email <span className="text-rose-500">*</span>
              </label>
              <input
                id="brief-email"
                className="input"
                type="email"
                required
                maxLength={160}
                placeholder="elena@bechtel-epc.com"
                value={state.email}
                onChange={(e) => setState({ ...state, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label htmlFor="brief-role" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
              Role, Organization, or Sector
            </label>
            <input
              id="brief-role"
              className="input"
              maxLength={160}
              placeholder="e.g. Lead Project Controls Engineer / Oil & Gas Mega-Project"
              value={state.role}
              onChange={(e) => setState({ ...state, role: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="brief-problem" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
              Operational Problem or Tool Request <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="brief-problem"
              className="textarea"
              required
              minLength={10}
              maxLength={3000}
              placeholder="Describe the operational friction: e.g. manual P6 schedule checking takes 4 days every cycle, subcontractor variance logs are unverified, or QA non-conformance records are delayed..."
              value={state.problem}
              onChange={(e) => setState({ ...state, problem: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
            >
              <span>
                {loading
                  ? 'Submitting Brief...'
                  : intent === 'early-access'
                  ? 'Request Early Access'
                  : intent === 'challenge'
                  ? 'Submit Project Challenge'
                  : 'Request Technical Briefing'}
              </span>
              <Send size={15} />
            </button>
            {status && !success && (
              <p className="text-xs text-rose-600 font-medium">{status}</p>
            )}
          </div>
        </form>
      )}
    </div>
  )
}

export default function SubmitIdea() {
  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900 mb-6"
      >
        <ArrowLeft size={14} /> Back to Home
      </Link>

      <div className="max-w-2xl">
        <span className="badge">
          <Lightbulb size={12} className="text-indigo-600" />
          <span>PROJECT BRIEFING & CHALLENGE SUBMISSION</span>
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Request Technical Briefing
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Describe an active project schedule bottleneck, contractor claim vulnerability, or EVM forecasting challenge for our applied AI lab to evaluate.
        </p>
      </div>

      <Suspense fallback={<div className="mt-10 p-12 text-center text-slate-500">Loading form...</div>}>
        <SubmitIdeaForm />
      </Suspense>
    </main>
  )
}
