import type { Day } from '../contributions'

/** GitHub-style squares: one column per week, Sunday at the top */
export default function Heatmap({ days, weeks, className, onGlass }: { days: Day[]; weeks: number; className?: string; onGlass?: boolean }) {
  const last = days.at(-1)
  if (!last) return null
  const today = new Date(`${last.date}T12:00`).getDay()
  const shown = days.slice(-((weeks - 1) * 7 + today + 1))
  const offset = new Date(`${shown[0].date}T12:00`).getDay()
  const alpha = onGlass ? [0.18, 0.42, 0.62, 0.82, 1] : [0, 0.32, 0.54, 0.77, 1]
  return (
    <svg viewBox={`0 0 ${weeks * 12 - 2} 82`} className={className} role="img" aria-label={`${shown.reduce((n, d) => n + d.count, 0)} contributions in the last ${weeks} weeks`}>
      {shown.map((d, i) => {
        const n = i + offset
        return (
          <rect
            key={d.date} x={Math.floor(n / 7) * 12} y={(n % 7) * 12} width="10" height="10" rx="2.6"
            fill={onGlass ? '#fff' : d.level ? '#1f9d55' : 'var(--line)'} fillOpacity={onGlass || d.level ? alpha[d.level] : 1}
          >
            <title>{`${d.count} on ${new Date(`${d.date}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}</title>
          </rect>
        )
      })}
    </svg>
  )
}
