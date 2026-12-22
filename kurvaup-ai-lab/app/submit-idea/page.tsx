'use client'

import { FormEvent, Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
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
    setStatus('Sending your request...')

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
    setStatus('Our project controls team will read it and reply to your work email.')
    setState({ name: '', email: '', role: '', problem: '', website: '' })
  }

  const activeIntent = INTENT_OPTIONS.find((item) => item.id === intent)

  return (
    <div className="mt-12 border-t-2 border-black pt-10">
      {success ? (
        <div role="status" className="py-6">
          <h3 className="text-[28px] font-bold leading-tight">Request received</h3>
          <p className="mt-3 max-w-[34em] text-mute">
            {status}
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="btn-secondary mt-6"
          >
            Send another request
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-8">
          {/* Intent Selector */}
          <div>
            <span className="field-label">
              What do you need?
            </span>
            <div
              role="group"
              aria-label="Select inquiry type"
              className="grid gap-2.5 sm:grid-cols-3"
            >
              {INTENT_OPTIONS.map((opt) => {
                const active = intent === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setIntent(opt.id)}
                    className={`min-h-[48px] border px-4 py-2.5 font-semibold transition-colors ${
                      active ? 'border-black bg-black text-white' : 'border-[#767676] hover:border-black'
                    }`}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
            {activeIntent && (
              <p className="mt-3 text-mute">{activeIntent.hint}</p>
            )}
          </div>

          {matchedProduct && (
            <p className="bg-wash px-5 py-4">
              About <strong>{matchedProduct.name}</strong>, {matchedProduct.availability.toLowerCase()}
            </p>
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
              <label htmlFor="brief-name" className="field-label">
                Your name (optional)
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
              <label htmlFor="brief-email" className="field-label">
                Work email <span className="text-[#b3261e]">*</span>
              </label>
              <input
                id="brief-email"
                className="input"
                type="email"
                required
                maxLength={160}
                placeholder="name@company.com"
                value={state.email}
                onChange={(e) => setState({ ...state, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label htmlFor="brief-role" className="field-label">
              Role, organization or sector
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
            <label htmlFor="brief-problem" className="field-label">
              What is the problem? <span className="text-[#b3261e]">*</span>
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
                  ? 'Sending...'
                  : intent === 'early-access'
                  ? 'Request early access'
                  : intent === 'challenge'
                  ? 'Send request'
                  : 'Request briefing'}
              </span>
            </button>
            {status && !success && (
              <p role="alert" className={`font-semibold ${loading ? '' : 'text-[#b3261e]'}`}>
                {status}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  )
}

export default function SubmitIdea() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl px-5 py-[clamp(48px,6vw,96px)] text-lg sm:px-10">
      <h1 className="display text-[clamp(38px,5vw,68px)]">Request a briefing</h1>
      <p className="mt-6 max-w-[34em] text-pretty text-[clamp(18px,1.5vw,21px)]">
        Tell us about a schedule bottleneck, a claim you cannot verify or a forecast you do not trust. We will show you what the tools can do with it.
      </p>

      <Suspense fallback={<p className="mt-12">Loading form...</p>}>
        <SubmitIdeaForm />
      </Suspense>
    </main>
  )
}
