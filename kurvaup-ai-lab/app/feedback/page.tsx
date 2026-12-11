'use client'

import { FormEvent, Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, MessageSquare, Send } from 'lucide-react'
import { products } from '@/data/products'
import { trackEvent } from '@/lib/analytics'

function FeedbackForm() {
  const searchParams = useSearchParams()
  const productParam = searchParams.get('product') || ''

  const [state, setState] = useState({
    name: '',
    email: '',
    product: productParam,
    rating: '5',
    message: '',
    website: '',
  })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (productParam) {
      setState((prev) => ({ ...prev, product: productParam }))
    }
  }, [productParam])

  async function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setStatus('Submitting feedback to lab...')
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    })
    const data = await res.json().catch(() => ({}))
    setLoading(false)
    if (!res.ok) {
      setStatus(data.error || 'Could not send feedback.')
      return
    }
    await trackEvent('feedback_submit', {
      product: state.product || undefined,
      path: '/feedback',
    })
    setSuccess(true)
    setStatus('Thank you. Your field feedback has been recorded by our engineers.')
    setState({ name: '', email: '', product: '', rating: '5', message: '', website: '' })
  }

  const selectedProduct = products.find((p) => p.slug === state.product)

  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm sm:p-10">
      {success ? (
        <div className="py-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="mt-4 text-2xl font-bold text-slate-900">Feedback Logged</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
            {status}
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="btn-secondary mt-6"
          >
            Send Another Note
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-6">
          {selectedProduct && (
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 flex items-center justify-between text-xs">
              <span className="font-semibold text-indigo-900">
                Calibrating Model: <strong className="font-bold">{selectedProduct.name}</strong>
              </span>
              <span className="badge">{selectedProduct.category}</span>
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
              <label htmlFor="feedback-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                Your Name (Optional)
              </label>
              <input
                id="feedback-name"
                className="input"
                placeholder="e.g. David Vance"
                value={state.name}
                onChange={(e) => setState({ ...state, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="feedback-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                Work Email (Optional)
              </label>
              <input
                id="feedback-email"
                className="input"
                type="email"
                placeholder="david@contractor.com"
                value={state.email}
                onChange={(e) => setState({ ...state, email: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="feedback-product" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                Target Product Engine
              </label>
              <select
                id="feedback-product"
                className="select"
                value={state.product}
                onChange={(e) => setState({ ...state, product: e.target.value })}
              >
                <option value="">General Lab Feedback</option>
                {products.map((p) => (
                  <option value={p.slug} key={p.slug}>
                    {p.name} ({p.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="feedback-rating" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                Utility Score Rating
              </label>
              <select
                id="feedback-rating"
                className="select"
                value={state.rating}
                onChange={(e) => setState({ ...state, rating: e.target.value })}
              >
                <option value="5">★★★★★ 5 - Mission Critical</option>
                <option value="4">★★★★☆ 4 - High Value</option>
                <option value="3">★★★☆☆ 3 - Moderate Utility</option>
                <option value="2">★★☆☆☆ 2 - Needs Calibration</option>
                <option value="1">★☆☆☆☆ 1 - Substantial Gaps</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="feedback-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2 font-mono">
              Field Observations & Recommendations
            </label>
            <textarea
              id="feedback-message"
              className="textarea"
              required
              minLength={5}
              placeholder="Describe your operational experience, schedule logic integration issues, or requested features..."
              value={state.message}
              onChange={(e) => setState({ ...state, message: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
            >
              <span>{loading ? 'Transmitting...' : 'Submit Field Feedback'}</span>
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

export default function Feedback() {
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
          <MessageSquare size={12} className="text-indigo-600" />
          <span>FIELD TELEMETRY & FEEDBACK</span>
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Help Calibrate Our Engines
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Tell us what worked on site, what variances occurred, or what additional integrations would accelerate your project controls workflows.
        </p>
      </div>

      <Suspense fallback={<div className="mt-10 p-12 text-center text-slate-500">Loading form...</div>}>
        <FeedbackForm />
      </Suspense>
    </main>
  )
}
