import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body?.message || String(body.message).trim().length < 5) {
    return NextResponse.json(
      { ok: false, error: 'Feedback message is too short (at least 5 characters)' },
      { status: 400 }
    )
  }

  const supabase = createAdminClient()
  if (!supabase) {
    // In local dev without Supabase credentials, log and gracefully succeed
    console.log('[Local Dev] Feedback received:', {
      product_slug: body.product || null,
      name: body.name || null,
      email: body.email || null,
      rating: Number(body.rating) || null,
      message: String(body.message).trim(),
      created_at: new Date().toISOString(),
    })
    return NextResponse.json({ ok: true, devNotice: 'Logged to server console (Supabase offline in local dev)' })
  }

  const { error } = await supabase.from('feedback').insert({
    product_slug: body.product || null,
    name: body.name || null,
    email: body.email || null,
    rating: Number(body.rating) || null,
    message: String(body.message).trim(),
  })

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
