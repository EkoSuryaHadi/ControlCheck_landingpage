import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = checkRateLimit(`feedback:${ip}`, 5, 10 * 60 * 1000)
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    )
  }

  const body = await req.json().catch(() => null)
  if (typeof body?.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  const productSlug = typeof body?.product === 'string' ? body.product.trim().slice(0, 100) : null
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : null
  const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 160) : null
  const parsedRating = body?.rating !== undefined && body?.rating !== null && body?.rating !== '' ? Number(body.rating) : null
  const rating = parsedRating !== null && Number.isInteger(parsedRating) && parsedRating >= 1 && parsedRating <= 5 ? parsedRating : null

  if (message.length < 5 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: 'Feedback message must be between 5 and 3000 characters.' },
      { status: 400 }
    )
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid email address.' },
      { status: 400 }
    )
  }

  const supabase = createAdminClient()
  if (!supabase) {
    console.log('[Local Dev] Feedback received:', {
      product_slug: productSlug || null,
      name: name || null,
      email: email || null,
      rating,
      message,
      created_at: new Date().toISOString(),
    })
    return NextResponse.json({ ok: true, devNotice: 'Logged to server console (Supabase offline in local dev)' })
  }

  const { error } = await supabase.from('feedback').insert({
    product_slug: productSlug || null,
    name: name || null,
    email: email || null,
    rating,
    message,
  })

  if (error) {
    console.error('[API /api/feedback] Supabase insert failed:', error.message)
    return NextResponse.json({ ok: false, error: 'Unable to save feedback. Please try again later.' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
