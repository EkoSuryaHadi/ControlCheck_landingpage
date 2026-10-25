import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body?.problem || String(body.problem).trim().length < 10) {
    return NextResponse.json(
      { ok: false, error: 'Please describe the problem in more detail (at least 10 characters)' },
      { status: 400 }
    )
  }

  const supabase = createAdminClient()
  if (!supabase) {
    // In local dev without Supabase credentials, log and gracefully succeed
    console.log('[Local Dev] Idea received:', {
      name: body.name || null,
      email: body.email || null,
      role: body.role || null,
      problem: String(body.problem).trim(),
      created_at: new Date().toISOString(),
    })
    return NextResponse.json({ ok: true, devNotice: 'Logged to server console (Supabase offline in local dev)' })
  }

  const { error } = await supabase.from('product_ideas').insert({
    name: body.name || null,
    email: body.email || null,
    role: body.role || null,
    problem: String(body.problem).trim(),
  })

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
