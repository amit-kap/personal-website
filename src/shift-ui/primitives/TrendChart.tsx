import { useWidth } from '../useWidth'

const LEFT = 26
const TOP = 14
const HEIGHT = 110

/* A six-month trend: columns or a line with a soft fill, the latest value labelled. Fills its container. */
export function TrendChart({
  labels,
  values,
  max,
  ticks,
  unit = '',
  kind = 'line',
  color = 'var(--s-agent)',
  label,
}: {
  labels: string[]
  values: number[]
  max: number
  ticks: number[]
  unit?: string
  kind?: 'line' | 'columns'
  color?: string
  label: string
}) {
  const [ref, w] = useWidth<HTMLDivElement>()
  const n = values.length
  const slot = (w - LEFT) / n
  const x = (i: number) => LEFT + (i + 0.5) * slot
  const y = (v: number) => TOP + HEIGHT - (v / max) * HEIGHT
  const line = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
  const last = values[n - 1]
  const bar = Math.min(26, slot * 0.5)
  const id = `s-trend-${label.replace(/\W+/g, '-').toLowerCase()}`
  return (
    <div ref={ref} className="s-chart s-chart-flat" style={{ height: TOP + HEIGHT + 22 }}>
      {w > 0 && (
        <svg width={w} height={TOP + HEIGHT + 22} role="img" aria-label={`${label}: ${values.map((v, i) => `${labels[i]} ${v}${unit}`).join(', ')}`}>
          <defs>
            <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#7c5cd6" stopOpacity="0.22" />
              <stop offset="1" stopColor="#7c5cd6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={LEFT} x2={w} y1={y(v)} y2={y(v)} stroke={v === 0 ? 'var(--s-ink-2)' : 'var(--s-line-soft)'} strokeDasharray={v === 0 ? undefined : '2 3'} />
              <text className="s-axis" x={2} y={y(v) + 3}>
                {v}
                {unit}
              </text>
            </g>
          ))}
          {kind === 'columns' ? (
            values.map((v, i) => (
              <rect key={labels[i]} className="s-bar" x={x(i) - bar / 2} y={y(v)} width={bar} height={y(0) - y(v)} rx={2} fill={color} opacity={i === n - 1 ? 1 : 0.45} />
            ))
          ) : (
            <>
              <path d={`${line} L${x(n - 1)} ${y(0)} L${x(0)} ${y(0)}Z`} fill={`url(#${id})`} />
              <path d={line} fill="none" stroke={color} strokeWidth="1.6" />
              {values.map((v, i) => (
                <circle key={labels[i]} cx={x(i)} cy={y(v)} r={i === n - 1 ? 3.5 : 2} fill={i === n - 1 ? color : '#fff'} stroke={color} strokeWidth="1.2" />
              ))}
            </>
          )}
          <text className="s-axis s-axis-strong" x={x(n - 1)} y={y(last) - 8} textAnchor="middle" style={{ fill: color }}>
            {last}
            {unit}
          </text>
          {labels.map((l, i) => (
            <text key={l} className="s-axis" x={x(i)} y={TOP + HEIGHT + 15} textAnchor="middle">
              {l}
            </text>
          ))}
        </svg>
      )}
    </div>
  )
}
