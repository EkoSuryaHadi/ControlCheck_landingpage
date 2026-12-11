'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  FileInput,
  FileOutput,
  Maximize2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react'
import type { Product, ProductAvailability } from '@/data/products'
import { trackEvent } from '@/lib/analytics'

function availabilityBadgeClass(availability: ProductAvailability) {
  if (availability === 'Live Demo') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  }
  if (availability === 'Private Beta') {
    return 'border-indigo-200 bg-indigo-50 text-indigo-700'
  }
  return 'border-slate-200 bg-slate-100 text-slate-600'
}

function ProductPreview({ product }: { product: Product }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen])

  if (product.screenshot) {
    return (
      <>
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-sm md:p-4">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Inspect ${product.name} screenshot full screen`}
            className="group relative block w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white text-left focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Image
              src={product.screenshot}
              alt={`${product.name} application screenshot`}
              width={1280}
              height={800}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="block h-auto w-full object-cover transition duration-300 group-hover:scale-[1.01]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur transition group-hover:border-indigo-300 group-hover:text-indigo-600">
              <Maximize2 size={13} />
              <span>Inspect UI</span>
            </span>
          </button>
        </div>

        {lightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} screenshot preview`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-700 bg-white p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow hover:bg-slate-100"
              >
                <X size={18} />
              </button>
              <Image
                src={product.screenshot}
                alt={`${product.name} full-screen application screenshot`}
                width={1600}
                height={1000}
                sizes="95vw"
                className="max-h-[85vh] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        )}
      </>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
      <div className="relative rounded-xl border border-slate-200/70 bg-white p-5">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="h-2 w-24 rounded-full bg-indigo-600" />
            <div className="mt-2 h-1.5 w-16 rounded-full bg-slate-200" />
          </div>
          <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-indigo-700">
            AI ENGINE TELEMETRY
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            ['HEALTH', '98.4%'],
            ['SIGNALS', '42'],
            ['CONFIDENCE', 'High'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-center">
              <p className="text-[10px] font-mono font-semibold tracking-wider text-slate-500">{label}</p>
              <p className="mt-1 text-base font-extrabold text-slate-900">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex h-32 items-end gap-2 rounded-xl border border-slate-100 bg-slate-50/50 p-4">
          {[35, 52, 45, 68, 62, 85, 78, 92, 86, 95].map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500/40 to-cyan-400/80"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
          <div className="space-y-1">
            <div className="h-2 w-32 rounded-full bg-slate-300" />
            <div className="h-1.5 w-20 rounded-full bg-slate-200" />
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <BarChart3 size={20} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product
  related: Product[]
}) {
  useEffect(() => {
    trackEvent('product_view', { product: product.slug, path: `/products/${product.slug}` })
  }, [product.slug])

  function handleTryFree() {
    trackEvent('try_free_click', { product: product.slug, path: `/products/${product.slug}` })
  }

  const resolvedAppUrl = product.demoUrl || product.appUrl
  const appIsReady = Boolean(resolvedAppUrl && resolvedAppUrl !== '#')

  return (
    <main className="relative z-10 overflow-hidden pb-16">
      {/* Hero Header */}
      <section className="relative border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pb-20 lg:pt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft size={14} /> Back to product catalog
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge">{product.category}</span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${availabilityBadgeClass(
                    product.availability
                  )}`}
                >
                  <CircleDot size={12} />
                  {product.availability}
                </span>
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                {product.name}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600">
                {product.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {appIsReady ? (
                  <a
                    href={resolvedAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleTryFree}
                    className="btn-primary"
                  >
                    <span>Launch Live Demo</span>
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <Link
                    href={`/submit-idea?product=${product.slug}`}
                    onClick={handleTryFree}
                    className="btn-primary"
                  >
                    <span>Request Early Access</span>
                    <Sparkles size={16} className="text-cyan-200" />
                  </Link>
                )}
                <Link
                  href={`/feedback?product=${product.slug}`}
                  className="btn-secondary"
                >
                  <MessageSquare size={16} />
                  <span>Give Field Feedback</span>
                </Link>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white px-2 py-4 shadow-sm">
                <div className="px-4">
                  <ShieldCheck size={18} className="text-indigo-600" />
                  <p className="mt-1.5 text-xs font-medium text-slate-600">Audited Heuristics</p>
                </div>
                <div className="px-4">
                  <Users size={18} className="text-indigo-600" />
                  <p className="mt-1.5 text-xs font-medium text-slate-600">Human Governance</p>
                </div>
                <div className="px-4">
                  <Zap size={18} className="text-indigo-600" />
                  <p className="mt-1.5 text-xs font-medium text-slate-600">Site-Calibrated</p>
                </div>
              </div>
            </div>

            <ProductPreview product={product} />
          </div>
        </div>
      </section>

      {/* Problem & Approach */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-700">
              OPERATIONAL BOTTLENECK
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Why this product exists.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-indigo-200/90 bg-indigo-50/40 p-8 shadow-sm">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-700">
              PREDICTIVE RESOLUTION
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              How {product.name} resolves it.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {product.resolution}
            </p>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="border-y border-slate-200/80 bg-white/90 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="badge">KEY CAPABILITIES</span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Engineered for industrial precision.
            </h2>
            <p className="mt-3 text-slate-600">
              Focused capabilities calibrated against real project schedules, contracts, and quality specs.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {product.features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                    0{index + 1}
                  </span>
                  <CheckCircle2 size={16} className="text-emerald-600" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Inputs & Deliverables */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-2 text-indigo-600">
              <FileInput size={18} />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                SUPPORTED DATA INPUTS
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {product.inputs.map((inp) => (
                <li key={inp} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>{inp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-700">
              <FileOutput size={18} />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                OPERATIONAL DELIVERABLES
              </span>
            </div>
            <ul className="mt-5 space-y-3">
              {product.outputs.map((out) => (
                <li key={out} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Target Roles */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-indigo-600" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-600">
              TARGET STAKEHOLDERS
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Who operates this engine.
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {product.users.map((user) => (
              <span
                key={user}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {user}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-slate-200/80 bg-white/60 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="badge">RELATED ENGINES</span>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  Explore complementary AI tools.
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                <span>All engines</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-indigo-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="badge">{item.category}</span>
                    <ChevronRight
                      size={16}
                      className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Early Access CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-900 to-slate-900 p-8 sm:p-12 text-white shadow-xl">
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                ACTIVE LAB TESTING
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Deploy {product.name} on your next cycle.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300 leading-relaxed">
                Run historical audits, evaluate schedule variance, and benchmark accuracy with our engineering team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/submit-idea?product=${product.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-slate-900 shadow transition hover:bg-slate-100"
              >
                <span>Request Briefing</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href={`/feedback?product=${product.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <span>Provide Feedback</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
