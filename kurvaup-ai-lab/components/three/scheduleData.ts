// Shared schedule model for the project-controls background scene.
// X axis = project timeline (shared by the S-curve wall and the Gantt floor).
// Y axis (wall) = cumulative progress 0–100%.

export const CHART = {
  xMin: -6,
  xMax: 6,
  yMin: -2.4,
  yMax: 2.4,
  /** Data date / "Today" line on the timeline */
  dataDate: 0.8,
  /** Month gridlines */
  months: 12,
}

export const FLOOR = {
  y: CHART.yMin - 0.12,
  zStart: 0.25,
  rowGap: 0.52,
}

export const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1)
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3)

const sigmoid = (x: number, shift = 0) => 1 / (1 + Math.exp(-0.8 * (x - shift)))

/** Normalised (0..1) planned cumulative progress at time x */
export const plannedNorm = (x: number) => sigmoid(x)

/** Normalised actual progress – lags the baseline slightly (behind schedule) */
export const actualNorm = (x: number) => sigmoid(x, 0.6) * 0.97

/** Forecast from data date to completion, continuous with actual at the data date */
export const forecastNorm = (x: number) => {
  const dd = CHART.dataDate
  const a = actualNorm(dd)
  const s0 = sigmoid(dd, 0.95)
  return a + ((1 - a) * (sigmoid(x, 0.95) - s0)) / (1 - s0)
}

export const toY = (norm: number) => CHART.yMin + norm * (CHART.yMax - CHART.yMin)

export function sampleCurve(
  fn: (x: number) => number,
  from: number,
  to: number,
  segments = 80
): [number, number, number][] {
  const pts: [number, number, number][] = []
  for (let i = 0; i <= segments; i++) {
    const x = from + ((to - from) * i) / segments
    pts.push([x, toY(fn(x)), 0])
  }
  return pts
}

export type Activity = {
  name: string
  start: number
  duration: number
  /** Actual performance factor vs plan at the data date (1 = on plan) */
  performance: number
}

// EPC work breakdown – front row = Engineering (closest to the wall)
export const ACTIVITIES: Activity[] = [
  { name: 'Engineering', start: -5.6, duration: 4.2, performance: 1 },
  { name: 'Procurement', start: -4.2, duration: 4.6, performance: 0.86 },
  { name: 'Fabrication', start: -2.6, duration: 4.0, performance: 0.95 },
  { name: 'Construction', start: -1.4, duration: 5.8, performance: 0.78 },
  { name: 'Pre-Commissioning', start: 2.4, duration: 2.4, performance: 1 },
  { name: 'Commissioning', start: 3.8, duration: 1.8, performance: 1 },
  { name: 'Start-Up', start: 5.0, duration: 0.9, performance: 1 },
]

export const rowZ = (i: number) => FLOOR.zStart + FLOOR.rowGap * (i + 0.5)
export const floorDepth = () => FLOOR.zStart + FLOOR.rowGap * ACTIVITIES.length

/** Planned milestones sitting on the baseline curve */
export const MILESTONES = [-3.6, -0.6, 2.8, 5.4]
