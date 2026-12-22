// Illustrative 24-month EPC project behind the hero S-curve.
// Each phase has a weight, a planned window (months) and a delay that builds up over time.
export type Phase = { name: string; w: number; start: number; dur: number; lag: number }
export const END = 28 // months drawn; the plan is 24
export const PHASES: Phase[] = [
  { name: 'Engineering', w: 0.12, start: 0, dur: 10, lag: 0.5 },
  { name: 'Procurement', w: 0.24, start: 3, dur: 12, lag: 1.8 },
  { name: 'Fabrication', w: 0.17, start: 6, dur: 11, lag: 2.1 },
  { name: 'Construction', w: 0.35, start: 8, dur: 14, lag: 3 },
  { name: 'Commissioning', w: 0.12, start: 18, dur: 6, lag: 3.4 },
]
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (z: number) => { z = clamp(z); return z * z * (3 - 2 * z) }
const ramp = (t: number) => smooth(t / 20)
const phaseAt = (p: Phase, t: number, lag: number) => smooth((t - lag - p.start) / p.dur)
const cum = (k: number, t: number, lagOf: (p: Phase) => number) => { let v = 0; for (let j = 0; j <= k; j++) v += PHASES[j].w * phaseAt(PHASES[j], t, lagOf(PHASES[j])); return v }
export const plan = (k: number, t: number) => cum(k, t, () => 0)
export const site = (k: number, t: number, d: number) => cum(k, t, (p) => p.lag * ramp(Math.min(t, d))) // actual up to d, forecast after

export function readout(d: number, i: number) {
  const pct = (v: number) => Math.round(v * 100)
  const p = PHASES[i]
  if (!p) return { pv: pct(plan(4, d)), ev: pct(site(4, d, d)), days: Math.round(PHASES[4].lag * ramp(d) * 30.4) }
  return { pv: pct(phaseAt(p, d, 0)), ev: pct(phaseAt(p, d, p.lag * ramp(d))), days: Math.round(p.lag * ramp(d) * 30.4) }
}
