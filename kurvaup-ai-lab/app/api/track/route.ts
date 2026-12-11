import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

const allowed = new Set([
  'page_view',
  'product_view',
  'try_free_click',
  'app_open',
  'feedback_submit',
  'idea_submit',
  'return_visit',
])

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = checkRateLimit(`track:${ip}`, 60, 60 * 1000)
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    )
  }

  const body = await req.json().catch(() => null)
  if (!body || !allowed.has(body.event)) {
    return NextResponse.json({ ok: false, error: 'Invalid event' }, { status: 400 })
  }

  const supabase = createAdminClient()
  if (!supabase) {
    // In local dev without Supabase, return 200 silently so it doesn't pollute console with 503
    return NextResponse.json({ ok: true, mocked: true })
  }

  const { error } = await supabase.from('analytics_events').insert({
    event_name: body.event,
    product_slug: typeof body.properties?.product === 'string' ? body.properties.product.slice(0, 100) : null,
    session_id: typeof body.sessionId === 'string' ? body.sessionId.slice(0, 128) : null,
    visitor_id: typeof body.visitorId === 'string' ? body.visitorId.slice(0, 128) : null,
    path: typeof body.properties?.path === 'string' ? body.properties.path.slice(0, 256) : null,
    properties: typeof body.properties === 'object' && body.properties !== null ? body.properties : {},
    referrer: req.headers.get('referer')?.slice(0, 512) || null,
    user_agent: req.headers.get('user-agent')?.slice(0, 512) || null,
  })

  if (error) {
    console.error('[API /api/track] Supabase insert failed:', error.message)
    return NextResponse.json({ ok: false, error: 'Failed to record analytics event' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
