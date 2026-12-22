'use client'

import { FormEvent, Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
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
    setStatus('Sending your feedback...')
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
    setStatus('Thank you. Our engineers will read it.')
    setState({ name: '', email: '', product: '', rating: '5', message: '', website: '' })
  }

  const selectedProduct = products.find((p) => p.slug === state.product)

  return (
    <div className="mt-12 border-t-2 border-black pt-10">
      {success ? (
        <div role="status" className="py-6">
          <h3 className="text-[28px] font-bold leading-tight">Feedback received</h3>
          <p className="mt-3 max-w-[34em] text-mute">
            {status}
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="btn-secondary mt-6"
          >
            Send more feedback
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-8">
          {selectedProduct && (
            <p className="bg-wash px-5 py-4">
              About <strong>{selectedProduct.name}</strong>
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
              <label htmlFor="feedback-name" className="field-label">
                Your name (optional)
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
              <label htmlFor="feedback-email" className="field-label">
                Work email (optional)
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
              <label htmlFor="feedback-product" className="field-label">
                Product
              </label>
              <select
                id="feedback-product"
                className="select"
                value={state.product}
                onChange={(e) => setState({ ...state, product: e.target.value })}
              >
                <option value="">General feedback</option>
                {products.map((p) => (
                  <option value={p.slug} key={p.slug}>
                    {p.name} ({p.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="feedback-rating" className="field-label">
                How useful is it?
              </label>
              <select
                id="feedback-rating"
                className="select"
                value={state.rating}
                onChange={(e) => setState({ ...state, rating: e.target.value })}
              >
                <option value="5">5, essential</option>
                <option value="4">4, very useful</option>
                <option value="3">3, somewhat useful</option>
                <option value="2">2, needs work</option>
                <option value="1">1, not useful yet</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="feedback-message" className="field-label">
              Your feedback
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
              <span>{loading ? 'Sending...' : 'Send feedback'}</span>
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

export default function Feedback() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl px-5 py-[clamp(48px,6vw,96px)] text-lg sm:px-10">
      <h1 className="display text-[clamp(38px,5vw,68px)]">Give feedback</h1>
      <p className="mt-6 max-w-[34em] text-pretty text-[clamp(18px,1.5vw,21px)]">
        Tell us what worked on site, what did not, and what you would need before using it every week.
      </p>

      <Suspense fallback={<p className="mt-12">Loading form...</p>}>
        <FeedbackForm />
      </Suspense>
    </main>
  )
}
