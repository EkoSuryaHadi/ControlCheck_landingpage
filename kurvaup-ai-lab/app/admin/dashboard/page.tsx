import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { products } from '@/data/products'
import { LogoutButton } from '@/components/LogoutButton'
import { TrendChart } from '@/components/admin/TrendChart'
import {
  ConversionFunnel,
  KpiGrid,
  ProductRankingTable,
  RecentFeedbackPanel,
  RecentIdeasPanel,
  type FeedbackRow,
  type IdeaRow,
  type ProductRankingItem,
} from '@/components/admin/DashboardPanels'

export const dynamic = 'force-dynamic'

type AnalyticsEvent = {
  event_name: string
  product_slug: string | null
  visitor_id: string | null
  session_id: string | null
  created_at: string
}

type FeedbackRatingRow = {
  product_slug: string | null
  rating: number | null
}

type DashboardSummaryRpc = {
  visitors: number
  sessions: number
  returning_users: number
  sessions_visitors: number
  page_views: number
  product_views: number
  try_clicks: number
  current_7_events: number
  previous_7_events: number
  daily: Array<{ key: string; value: number }>
  products: Array<{
    product_slug: string
    views: number
    tries: number
    unique_visitors: number
    returning_visitors: number
    sessions_visitors: number
    current_7: number
    previous_7: number
    avg_rating: number
    rating_count: number
  }>
}

function pct(n: number, d: number) {
  return d ? Math.round((n / d) * 100) : 0
}

function clamp(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10)
}

function shortDate(key: string) {
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(`${key}T00:00:00Z`))
}

function signalFor(score: number): ProductRankingItem['signal'] {
  if (score >= 75) {
    return { label: 'Monetization candidate', tone: 'positive' }
  }
  if (score >= 50) {
    return { label: 'Continue validation', tone: 'neutral' }
  }
  return { label: 'Review positioning', tone: 'warning' }
}

function computePvsItem(params: {
  product: (typeof products)[number]
  views: number
  tries: number
  uniqueVisitors: number
  returningVisitors: number
  sessionsVisitors: number
  avgRating: number
  ratingCount: number
  current7: number
  previous7: number
}): ProductRankingItem {
  const {
    product,
    views,
    tries,
    uniqueVisitors,
    returningVisitors,
    sessionsVisitors,
    avgRating,
    ratingCount,
    current7,
    previous7,
  } = params

  const productRetention = pct(returningVisitors, Math.max(1, sessionsVisitors))
  const feedbackQuality = ratingCount ? (avgRating / 5) * 100 : 50
  const productGrowth = previous7
    ? clamp(50 + ((current7 - previous7) / previous7) * 50)
    : current7
    ? 70
    : 50

  const adoption = clamp(uniqueVisitors * 4)
  const engagement = clamp(pct(tries, views))
  const retentionScore = sessionsVisitors ? productRetention : 50

  const pvs = Math.round(
    adoption * 0.3 +
      engagement * 0.25 +
      retentionScore * 0.2 +
      feedbackQuality * 0.15 +
      productGrowth * 0.1
  )

  return {
    product,
    views,
    tries,
    uniqueVisitors,
    conversion: pct(tries, views),
    retention: productRetention,
    pvs,
    signal: signalFor(pvs),
  }
}

export default async function AdminDashboard() {
  const auth = createClient()
  const {
    data: { user },
  } = await auth.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const allowed = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean)

  if (allowed.length && !allowed.includes((user.email || '').toLowerCase())) {
    redirect('/')
  }

  const db = createAdminClient()
  const now = new Date()
  const since30 = new Date(now.getTime() - 30 * 86400000)
  const since14 = new Date(now.getTime() - 13 * 86400000)
  const since7 = new Date(now.getTime() - 7 * 86400000)
  const sincePrevious7 = new Date(now.getTime() - 14 * 86400000)

  const [
    rpcResult,
    feedbackResult,
    feedbackCountResult,
    ideasResult,
    ideasCountResult,
  ] = db
    ? await Promise.all([
        db.rpc('get_dashboard_summary', { p_days: 30 }),
        db
          .from('feedback')
          .select('id,product_slug,name,rating,message,created_at')
          .order('created_at', { ascending: false })
          .limit(8),
        db
          .from('feedback')
          .select('*', { count: 'exact', head: true })
          .gte('created_at', since30.toISOString()),
        db
          .from('product_ideas')
          .select('id,name,email,role,problem,created_at')
          .order('created_at', { ascending: false })
          .limit(8),
        db
          .from('product_ideas')
          .select('*', { count: 'exact', head: true })
          .gte('created_at', since30.toISOString()),
      ])
    : [
        { data: null, error: null },
        { data: [] as FeedbackRow[] },
        { count: 0 },
        { data: [] as IdeaRow[] },
        { count: 0 },
      ]

  const recentFeedback = (feedbackResult.data ?? []) as FeedbackRow[]
  const feedbackCount = feedbackCountResult.count ?? 0
  const recentIdeas = (ideasResult.data ?? []) as IdeaRow[]
  const ideasCount = ideasCountResult.count ?? 0

  const rpcData = !rpcResult.error && rpcResult.data ? (rpcResult.data as DashboardSummaryRpc) : null

  let visitors = 0
  let sessions = 0
  let returningUsers = 0
  let retentionRate = 0
  let pageViews = 0
  let productViews = 0
  let tryClicks = 0
  let current7Events = 0
  let previous7Events = 0
  let dailyData: Array<{ key: string; label: string; value: number }> = []
  let ranking: ProductRankingItem[] = []

  if (rpcData) {
    visitors = rpcData.visitors ?? 0
    sessions = rpcData.sessions ?? 0
    returningUsers = rpcData.returning_users ?? 0
    retentionRate = pct(returningUsers, Math.max(1, rpcData.sessions_visitors ?? 0))
    pageViews = rpcData.page_views ?? 0
    productViews = rpcData.product_views ?? 0
    tryClicks = rpcData.try_clicks ?? 0
    current7Events = rpcData.current_7_events ?? 0
    previous7Events = rpcData.previous_7_events ?? 0

    dailyData = (rpcData.daily ?? []).map((d) => ({
      key: d.key,
      label: shortDate(d.key),
      value: d.value,
    }))

    const rpcProductsBySlug = new Map(
      (rpcData.products ?? []).map((item) => [item.product_slug, item])
    )

    ranking = products
      .map((product) => {
        const agg = rpcProductsBySlug.get(product.slug)
        return computePvsItem({
          product,
          views: agg?.views ?? 0,
          tries: agg?.tries ?? 0,
          uniqueVisitors: agg?.unique_visitors ?? 0,
          returningVisitors: agg?.returning_visitors ?? 0,
          sessionsVisitors: agg?.sessions_visitors ?? 0,
          avgRating: agg?.avg_rating ?? 0,
          ratingCount: agg?.rating_count ?? 0,
          current7: agg?.current_7 ?? 0,
          previous7: agg?.previous_7 ?? 0,
        })
      })
      .sort((a, b) => b.pvs - a.pvs)
  } else {
    // Graceful fallback when RPC is not yet deployed in Supabase or running offline
    const [eventResult, ratingResult] = db
      ? await Promise.all([
          db
            .from('analytics_events')
            .select('event_name,product_slug,visitor_id,session_id,created_at')
            .gte('created_at', since30.toISOString())
            .order('created_at', { ascending: true })
            .limit(20000),
          db
            .from('feedback')
            .select('product_slug,rating')
            .gte('created_at', since30.toISOString())
            .not('rating', 'is', null)
            .limit(5000),
        ])
      : [{ data: [] as AnalyticsEvent[] }, { data: [] as FeedbackRatingRow[] }]

    const events = (eventResult.data ?? []) as AnalyticsEvent[]
    const allRatings = (ratingResult.data ?? []) as FeedbackRatingRow[]

    visitors = new Set(events.map((e) => e.visitor_id).filter(Boolean)).size
    sessions = new Set(events.map((e) => e.session_id).filter(Boolean)).size
    pageViews = events.filter((e) => e.event_name === 'page_view').length
    productViews = events.filter((e) => e.event_name === 'product_view').length
    tryClicks = events.filter((e) => e.event_name === 'try_free_click').length

    const sessionsByVisitor = new Map<string, Set<string>>()
    for (const event of events) {
      if (!event.visitor_id || !event.session_id) continue
      if (!sessionsByVisitor.has(event.visitor_id)) {
        sessionsByVisitor.set(event.visitor_id, new Set())
      }
      sessionsByVisitor.get(event.visitor_id)?.add(event.session_id)
    }

    returningUsers = Array.from(sessionsByVisitor.values()).filter((set) => set.size > 1).length
    retentionRate = pct(returningUsers, Math.max(1, sessionsByVisitor.size))

    dailyData = Array.from({ length: 14 }, (_, index) => {
      const date = new Date(since14.getTime() + index * 86400000)
      const key = dateKey(date)
      const value = events.filter(
        (e) =>
          dateKey(new Date(e.created_at)) === key &&
          ['page_view', 'product_view', 'try_free_click'].includes(e.event_name)
      ).length
      return { key, label: shortDate(key), value }
    })

    current7Events = events.filter((e) => new Date(e.created_at) >= since7).length
    previous7Events = events.filter((e) => {
      const date = new Date(e.created_at)
      return date >= sincePrevious7 && date < since7
    }).length

    ranking = products
      .map((product) => {
        const pe = events.filter((e) => e.product_slug === product.slug)
        const views = pe.filter((e) => e.event_name === 'product_view').length
        const tries = pe.filter((e) => e.event_name === 'try_free_click').length
        const uniqueVisitors = new Set(pe.map((e) => e.visitor_id).filter(Boolean)).size

        const productSessionsByVisitor = new Map<string, Set<string>>()
        pe.forEach((e) => {
          if (!e.visitor_id || !e.session_id) return
          if (!productSessionsByVisitor.has(e.visitor_id)) {
            productSessionsByVisitor.set(e.visitor_id, new Set())
          }
          productSessionsByVisitor.get(e.visitor_id)?.add(e.session_id)
        })

        const returning = Array.from(productSessionsByVisitor.values()).filter(
          (set) => set.size > 1
        ).length

        const productRatings = allRatings.filter(
          (f) => f.product_slug === product.slug && typeof f.rating === 'number'
        )
        const avgRating = productRatings.length
          ? productRatings.reduce((sum, f) => sum + (f.rating ?? 0), 0) / productRatings.length
          : 0

        const current7 = pe.filter((e) => new Date(e.created_at) >= since7).length
        const previous7 = pe.filter((e) => {
          const date = new Date(e.created_at)
          return date >= sincePrevious7 && date < since7
        }).length

        return computePvsItem({
          product,
          views,
          tries,
          uniqueVisitors,
          returningVisitors: returning,
          sessionsVisitors: productSessionsByVisitor.size,
          avgRating,
          ratingCount: productRatings.length,
          current7,
          previous7,
        })
      })
      .sort((a, b) => b.pvs - a.pvs)
  }

  const conversion = pct(tryClicks, productViews)
  const growthRate = previous7Events
    ? Math.round(((current7Events - previous7Events) / previous7Events) * 100)
    : current7Events
    ? 100
    : 0

  const bestProduct = ranking[0]

  const funnel = [
    { label: 'Site Views', value: pageViews || productViews },
    { label: 'Product Views', value: productViews },
    { label: 'Try Free', value: tryClicks },
  ]
  const funnelMax = Math.max(1, ...funnel.map((f) => f.value))

  const kpis = [
    { label: 'Unique Users', value: visitors, sub: `${returningUsers} returning` },
    { label: 'Sessions', value: sessions, sub: `${retentionRate}% retention` },
    { label: 'Product Views', value: productViews, sub: `${pageViews} page views` },
    { label: 'Try Free', value: tryClicks, sub: `${conversion}% conversion` },
    { label: 'Feedback', value: feedbackCount, sub: 'last 30 days' },
    { label: 'Briefings / Ideas', value: ideasCount, sub: 'last 30 days' },
  ]

  return (
    <main className="mx-auto max-w-7xl px-6 py-10 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            <p className="font-mono text-xs font-semibold tracking-[.22em] text-indigo-600">
              ADMIN ANALYTICS · V2
            </p>
          </div>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 lg:text-5xl">
            Product Validation Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Last 30 days · {user.email}
          </p>
        </div>

        <div className="flex gap-3">
          <Link href="/" className="btn-secondary">
            View Site
          </Link>
          <LogoutButton />
        </div>
      </div>

      <KpiGrid kpis={kpis} />

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.55fr_.85fr]">
        <div className="card p-5 lg:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
                Usage trend
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Daily engagement
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-right">
              <p className="text-xs font-medium text-slate-500">7-day growth</p>
              <p
                className={`font-mono text-sm font-bold ${
                  growthRate >= 0 ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {growthRate >= 0 ? '+' : ''}
                {growthRate}%
              </p>
            </div>
          </div>

          <div className="mt-5">
            <TrendChart
              data={dailyData.map((d) => ({ label: d.label, value: d.value }))}
            />
          </div>
        </div>

        <div className="card p-5 lg:p-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
            Validation signal
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">Leading product</h2>

          {bestProduct ? (
            <div className="mt-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-slate-900">
                    {bestProduct.product.name}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {bestProduct.signal.label}
                  </p>
                </div>

                <p className="font-mono text-4xl font-bold text-indigo-600">
                  {bestProduct.pvs}
                  <span className="text-lg font-semibold text-slate-400">/100</span>
                </p>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-600"
                  style={{ width: `${bestProduct.pvs}%` }}
                />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3">
                  <p className="font-mono text-lg font-bold text-slate-900">
                    {bestProduct.uniqueVisitors}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Users
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3">
                  <p className="font-mono text-lg font-bold text-slate-900">
                    {bestProduct.conversion}%
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Conversion
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3">
                  <p className="font-mono text-lg font-bold text-slate-900">
                    {bestProduct.retention}%
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Retention
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-500">No product data yet.</p>
          )}
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <ConversionFunnel funnel={funnel} funnelMax={funnelMax} />
        <RecentFeedbackPanel recentFeedback={recentFeedback} products={products} />
      </section>

      <RecentIdeasPanel ideas={recentIdeas} />

      <ProductRankingTable ranking={ranking} />
    </main>
  )
}
