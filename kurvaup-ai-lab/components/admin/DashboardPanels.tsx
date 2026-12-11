import Link from 'next/link'
import type { Product } from '@/data/products'

export type FeedbackRow = {
  id: string
  product_slug: string | null
  name: string | null
  rating: number | null
  message: string
  created_at: string
}

export type IdeaRow = {
  id: string
  name: string | null
  email: string | null
  role: string | null
  problem: string
  created_at: string
}

export type ProductRankingItem = {
  product: Product
  views: number
  tries: number
  uniqueVisitors: number
  conversion: number
  retention: number
  pvs: number
  signal: {
    label: string
    tone: 'positive' | 'neutral' | 'warning'
  }
}

export type KpiItem = {
  label: string
  value: number
  sub: string
}

export type FunnelStep = {
  label: string
  value: number
}

function pct(n: number, d: number) {
  return d ? Math.round((n / d) * 100) : 0
}

function formatDateShort(iso: string) {
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(iso))
}

export function KpiGrid({ kpis }: { kpis: KpiItem[] }) {
  return (
    <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi) => (
        <div className="card p-5" key={kpi.label}>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[.14em] text-slate-500">
            {kpi.label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {kpi.value.toLocaleString()}
          </p>
          <p className="mt-2 text-xs font-medium text-slate-500">{kpi.sub}</p>
        </div>
      ))}
    </section>
  )
}

export function ConversionFunnel({
  funnel,
  funnelMax,
}: {
  funnel: FunnelStep[]
  funnelMax: number
}) {
  return (
    <div className="card p-5 lg:p-6">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
          Conversion funnel
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          Discover → Evaluate → Try
        </h2>
      </div>

      <div className="mt-6 space-y-5">
        {funnel.map((step, index) => (
          <div key={step.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">
                {index + 1}. {step.label}
              </span>
              <span className="font-mono font-semibold text-slate-900">
                {step.value.toLocaleString()}
              </span>
            </div>

            <div className="h-9 overflow-hidden rounded-xl bg-slate-100">
              <div
                className="flex h-full items-center rounded-xl border border-indigo-200 bg-indigo-600/15 px-3 text-xs font-semibold text-indigo-700"
                style={{
                  width: `${Math.max(step.value ? 18 : 0, (step.value / funnelMax) * 100)}%`,
                }}
              >
                {index > 0 && funnel[index - 1].value
                  ? `${pct(step.value, funnel[index - 1].value)}%`
                  : ''}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function RecentFeedbackPanel({
  recentFeedback,
  products,
}: {
  recentFeedback: FeedbackRow[]
  products: Product[]
}) {
  return (
    <div className="card p-5 lg:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
            Voice of user
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">Latest feedback</h2>
        </div>

        <Link
          href="/feedback"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
        >
          Open form
        </Link>
      </div>

      <div className="mt-5 space-y-3">
        {recentFeedback.length ? (
          recentFeedback.slice(0, 5).map((feedback) => {
            const product = products.find((p) => p.slug === feedback.product_slug)

            return (
              <div
                key={feedback.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-indigo-600">
                    {product?.name || 'General feedback'}
                  </p>
                  <span className="font-mono text-xs font-semibold text-slate-600">
                    {feedback.rating ? `${feedback.rating}/5` : 'No rating'}
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-700">
                  {feedback.message}
                </p>

                <p className="mt-2 text-[11px] font-medium text-slate-500">
                  {feedback.name || 'Anonymous'} · {formatDateShort(feedback.created_at)}
                </p>
              </div>
            )
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            No feedback has been submitted yet.
          </div>
        )}
      </div>
    </div>
  )
}

export function RecentIdeasPanel({ ideas }: { ideas: IdeaRow[] }) {
  return (
    <section className="card mt-6 p-5 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
            Lead & briefing pipeline
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Latest Briefings & Ideas
          </h2>
        </div>

        <Link
          href="/submit-idea"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
        >
          Open intake form
        </Link>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {ideas.length ? (
          ideas.map((idea) => (
            <div
              key={idea.id}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold text-slate-900">
                    {idea.name || 'Anonymous'}{' '}
                    {idea.role ? (
                      <span className="font-medium text-slate-500">· {idea.role}</span>
                    ) : null}
                  </p>
                  <span className="font-mono text-[11px] font-medium text-slate-500 shrink-0">
                    {formatDateShort(idea.created_at)}
                  </span>
                </div>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-700">
                  {idea.problem}
                </p>
              </div>

              {idea.email && (
                <p className="mt-3 pt-2.5 border-t border-slate-200/70 font-mono text-xs text-indigo-600">
                  {idea.email}
                </p>
              )}
            </div>
          ))
        ) : (
          <div className="md:col-span-2 rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            No briefings or product ideas have been submitted yet.
          </div>
        )}
      </div>
    </section>
  )
}

export function ProductRankingTable({ ranking }: { ranking: ProductRankingItem[] }) {
  return (
    <section className="card mt-6 overflow-hidden">
      <div className="border-b border-slate-200/80 p-5 lg:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
              Product portfolio
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Performance & Product Validation Score
            </h2>
          </div>

          <p className="max-w-xl text-xs leading-5 text-slate-500">
            PVS v2: 30% adoption · 25% Try Free conversion · 20% retention · 15% feedback rating · 10% 7-day growth.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Product</th>
              <th className="p-4">Views</th>
              <th className="p-4">Try Free</th>
              <th className="p-4">Users</th>
              <th className="p-4">Conversion</th>
              <th className="p-4">Retention</th>
              <th className="p-4">PVS</th>
              <th className="p-4">Decision signal</th>
            </tr>
          </thead>

          <tbody>
            {ranking.map((r, index) => (
              <tr
                className="border-t border-slate-200/80 transition hover:bg-slate-50/80"
                key={r.product.slug}
              >
                <td className="p-4 font-mono text-xs font-semibold text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </td>

                <td className="p-4">
                  <p className="font-semibold text-slate-900">{r.product.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{r.product.category}</p>
                </td>

                <td className="p-4 font-mono text-slate-800">{r.views}</td>
                <td className="p-4 font-mono text-slate-800">{r.tries}</td>
                <td className="p-4 font-mono text-slate-800">{r.uniqueVisitors}</td>
                <td className="p-4 font-mono text-slate-800">{r.conversion}%</td>
                <td className="p-4 font-mono text-slate-800">{r.retention}%</td>

                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="min-w-14 font-mono font-semibold text-indigo-600">
                      {r.pvs}/100
                    </span>
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full bg-indigo-600"
                        style={{ width: `${r.pvs}%` }}
                      />
                    </div>
                  </div>
                </td>

                <td className="p-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${
                      r.signal.tone === 'positive'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : r.signal.tone === 'neutral'
                        ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                        : 'border-amber-200 bg-amber-50 text-amber-800'
                    }`}
                  >
                    {r.signal.label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
