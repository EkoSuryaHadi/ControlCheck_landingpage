export function TrendChart({
  data,
}: {
  data: Array<{
    label: string
    value: number
  }>
}) {
  const width = 760
  const height = 220
  const padX = 16
  const padY = 18

  const max = Math.max(1, ...data.map((d) => d.value))

  const points = data.map((d, i) => {
    const x =
      data.length === 1
        ? width / 2
        : padX + (i / (data.length - 1)) * (width - padX * 2)

    const y = height - padY - (d.value / max) * (height - padY * 2)

    return {
      ...d,
      x,
      y,
    }
  })

  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ')

  const area = points.length
    ? `${path} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`
    : ''

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-[220px] w-full"
        role="img"
        aria-label="Daily usage trend"
      >
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0891B2" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={padX}
            y1={height - padY - f * (height - padY * 2)}
            x2={width - padX}
            y2={height - padY - f * (height - padY * 2)}
            stroke="rgba(148,163,184,0.28)"
            strokeWidth="1"
          />
        ))}

        {area && <path d={area} fill="url(#trend-fill)" />}

        {path && (
          <path
            d={path}
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {points.map((p) => (
          <circle
            key={p.label}
            cx={p.x}
            cy={p.y}
            r="3.5"
            fill="#FFFFFF"
            stroke="#4F46E5"
            strokeWidth="2.5"
          />
        ))}
      </svg>

      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-slate-500">
        {data
          .filter((_, i) => i % 2 === 0)
          .slice(0, 7)
          .map((d) => (
            <span key={d.label}>{d.label}</span>
          ))}
      </div>
    </div>
  )
}
