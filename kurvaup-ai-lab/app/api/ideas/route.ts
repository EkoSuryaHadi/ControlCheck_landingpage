import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = checkRateLimit(`ideas:${ip}`, 5, 10 * 60 * 1000)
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
  const problem = typeof body?.problem === 'string' ? body.problem.trim() : ''
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : null
  const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 160) : null
  const role = typeof body?.role === 'string' ? body.role.trim().slice(0, 160) : null

  if (problem.length < 10 || problem.length > 3000) {
    return NextResponse.json(
      { ok: false, error: 'Please describe the problem between 10 and 3000 characters.' },
      { status: 400 }
    )
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid work email address.' },
      { status: 400 }
    )
  }

  const supabase = createAdminClient()
  if (!supabase) {
    console.log('[Local Dev] Idea received:', {
      name,
      email,
      role,
      problem,
      created_at: new Date().toISOString(),
    })
    return NextResponse.json({ ok: true, devNotice: 'Logged to server console (Supabase offline in local dev)' })
  }

  const { error } = await supabase.from('product_ideas').insert({
    name: name || null,
    email: email || null,
    role: role || null,
    problem,
  })

  if (error) {
    console.error('[API /api/ideas] Supabase insert failed:', error.message)
    return NextResponse.json({ ok: false, error: 'Unable to save submission. Please try again later.' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
