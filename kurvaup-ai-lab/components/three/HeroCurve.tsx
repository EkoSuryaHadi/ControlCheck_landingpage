'use client'

import { useEffect, useRef, useState } from 'react'
import { END, PHASES, plan, readout, site } from './curveModel'
import type { CurveView } from './curveScene'

const START_MONTH = 14
const NAMES = ['Whole project', ...PHASES.map((p) => p.name)]
const LEGEND = [
  { label: 'Actual', swatch: 'border border-white bg-black' },
  { label: 'Forecast', swatch: 'bg-forecast' },
  { label: 'Behind plan', swatch: 'bg-signal' },
]

/** 2D version of the same data, shown when WebGL is not available. */
function FlatCurve({ month }: { month: number }) {
  const all = PHASES.length - 1
  const line = (f: (t: number) => number, a: number, b: number) =>
    Array.from({ length: 91 }, (_, i) => {
      const t = a + ((b - a) * i) / 90
      return `${((t / END) * 1000).toFixed(1)} ${(400 - f(t) * 350).toFixed(1)}`
    })
  const planned = line((t) => plan(all, t), 0, END)
  const now = (t: number) => site(all, t, month)
  const d = ((month / END) * 1000).toFixed(1)

  return (
    <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true" className="block h-full w-full">
      <path d={`M${planned.join('L')}L${line(now, 0, END).reverse().join('L')}Z`} fill="#ffc700" />
      <path d={`M${d} 400L${line(now, month, END).join('L')}L1000 400Z`} fill="#d4d4d4" />
      <path d={`M0 400L${line(now, 0, month).join('L')}L${d} 400Z`} />
    </svg>
  )
}

export function HeroCurve() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef<CurveView | null>(null)
  const latest = useRef({ month: START_MONTH, phase: -1 })
  const [month, setMonth] = useState(START_MONTH)
  const [phase, setPhase] = useState(-1)
  const [flat, setFlat] = useState(false)
  latest.current = { month, phase }

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    let gone = false
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => view.current?.setStill(motion.matches)

    import('./curveScene')
      .then(({ create }) => {
        if (gone) return
        view.current = create(el, {
          month: latest.current.month,
          selected: latest.current.phase,
          still: motion.matches,
          onPick: setPhase,
        })
      })
      .catch(() => {
        if (!gone) setFlat(true)
      })
    motion.addEventListener('change', onMotion)

    return () => {
      gone = true
      motion.removeEventListener('change', onMotion)
      view.current?.dispose()
      view.current = null
    }
  }, [])

  useEffect(() => view.current?.setMonth(month), [month])
  useEffect(() => view.current?.select(phase), [phase])

  const { pv, ev, days } = readout(month, phase)
  const delay = `${days} ${days === 1 ? 'day' : 'days'} late.`
  const late = days < 1 ? 'On plan so far.' : ev === 100 ? `Finished ${delay}` : `Forecast finish is ${delay}`

  return (
    <>
      <div className="relative lg:-mt-[clamp(10px,8vw,120px)] h-[clamp(340px,50vw,760px)]">
        {flat ? (
          <FlatCurve month={month} />
        ) : (
          <canvas
            ref={canvas}
            role="img"
            aria-label="3D S-curve in five slabs, one per EPC phase, showing actual progress, forecast and the gap behind plan"
            className="block h-full w-full"
          />
        )}
      </div>

      <div className="relative bg-black pb-12 pt-7 text-white">
        <div className="shell">
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
            {LEGEND.map((item) => (
              <span key={item.label} className="flex items-center gap-2">
                <span className={`h-3.5 w-3.5 ${item.swatch}`} />
                {item.label}
              </span>
            ))}
          </div>

          <div role="group" aria-label="Choose a phase" className="mt-6 flex flex-wrap gap-2.5">
            {NAMES.map((name, i) => {
              const on = phase === i - 1
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPhase(i - 1)}
                  className={`min-h-[44px] border px-4 py-2 font-semibold transition-colors ${
                    on ? 'border-signal bg-signal text-black' : 'border-[#7a7a7a] hover:border-white'
                  }`}
                >
                  {name}
                </button>
              )
            })}
          </div>

          <div className="mt-6 grid items-end gap-x-16 gap-y-6 md:grid-cols-2">
            <div>
              <label htmlFor="data-date" className="block text-[17px] font-semibold">
                Move the data date: month {month} of 24
              </label>
              <input
                id="data-date"
                type="range"
                min={4}
                max={22}
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="mt-1 h-11 w-full cursor-pointer accent-signal"
              />
            </div>
            <p aria-live="polite" className="text-[clamp(22px,2.2vw,32px)] font-semibold leading-tight">
              {NAMES[phase + 1]}: plan says {pv}%, site says {ev}%. <span className="text-signal">{late}</span>
            </p>
          </div>

          <p className="mt-5 text-[15px] text-[#b8b8b8]">
            {!flat && 'Drag the model to turn it, or click a slab. Each slab adds one phase, and the back one is the whole project. '}
            Illustrative 24-month project, not client data.
          </p>
        </div>
      </div>
    </>
  )
}
