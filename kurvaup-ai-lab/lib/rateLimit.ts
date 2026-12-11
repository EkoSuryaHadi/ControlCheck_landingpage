import type { NextRequest } from 'next/server'

const buckets = new Map<string, number[]>()

function pruneStaleEntries(now: number, maxWindowMs: number) {
  if (buckets.size <= 500) return
  const cutoff = now - maxWindowMs
  buckets.forEach((timestamps, key) => {
    const recent = timestamps.filter((t) => t > cutoff)
    if (recent.length === 0) {
      buckets.delete(key)
    } else {
      buckets.set(key, recent)
    }
  })
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  const realIp = req.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp
  return 'unknown'
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { ok: boolean; retryAfterSec: number } {
  const now = Date.now()
  pruneStaleEntries(now, windowMs)

  const cutoff = now - windowMs
  const existing = buckets.get(key) ?? []
  const recent = existing.filter((t) => t > cutoff)

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    buckets.set(key, recent)
    return { ok: false, retryAfterSec }
  }

  recent.push(now)
  buckets.set(key, recent)
  return { ok: true, retryAfterSec: 0 }
}
