import type { ReactNode } from 'react'

/** Drawn illustrations of what each project does. They are not screenshots. */

const panel = { fill: '#fff', fillOpacity: 0.1, stroke: '#fff', strokeOpacity: 0.22 } as const

const CHAPTERS = [
  { from: 0, to: 13, color: '#b79bff', w: 74 },
  { from: 13, to: 25, color: '#ff8fc4', w: 58 },
  { from: 25, to: 40, color: '#6fd3ff', w: 90 },
]

function EchoTag() {
  return (
    <>
      <rect x="20" y="30" width="360" height="118" rx="16" {...panel} />
      {CHAPTERS.map((c) => (
        <g key={c.color}>
          <rect x={38 + c.from * 8.2} y="44" width={(c.to - c.from) * 8.2 - 5} height="5" rx="2.5" fill={c.color} />
          {Array.from({ length: c.to - c.from }, (_, k) => {
            const i = c.from + k
            const h = 14 + 50 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6 + 1))
            return <rect key={i} x={39 + i * 8.2} y={98 - h / 2} width="4.4" height={h} rx="2.2" fill={c.color} opacity={i < 22 ? 1 : 0.45} />
          })}
        </g>
      ))}
      <path d="M220 56v82" stroke="#fff" strokeWidth="2" />
      <circle cx="220" cy="56" r="4.5" fill="#fff" />
      <rect x="20" y="162" width="168" height="74" rx="14" {...panel} />
      {CHAPTERS.map((c, i) => (
        <g key={c.color}>
          <circle cx="38" cy={180 + i * 19} r="4.5" fill={c.color} />
          <rect x="50" y={177 + i * 19} width={c.w} height="6" rx="3" fill="#fff" opacity=".8" />
        </g>
      ))}
      <rect x="200" y="162" width="180" height="74" rx="14" {...panel} />
      <rect x="216" y="177" width="140" height="6" rx="3" fill="#fff" opacity=".4" />
      <rect x="212" y="191" width="150" height="14" rx="5" fill="#ff8fc4" opacity=".4" />
      <rect x="216" y="195" width="118" height="6" rx="3" fill="#fff" />
      <rect x="216" y="213" width="126" height="6" rx="3" fill="#fff" opacity=".4" />
    </>
  )
}

function Rydex() {
  return (
    <>
      <clipPath id="ry"><rect x="20" y="26" width="360" height="212" rx="18" /></clipPath>
      <g clipPath="url(#ry)">
        <rect x="20" y="26" width="360" height="212" fill="#052e38" />
        <g stroke="#2a7f83" strokeWidth="7" fill="none">
          <path d="M0 90 400 60M0 170 400 140M0 240 400 214M90 0 120 260M200 0 228 260M310 0 332 260" />
        </g>
        <path d="M0 120C120 90 210 210 400 96" stroke="#53c7bd" strokeWidth="9" fill="none" />
        {[92, 64, 36].map((r, i) => (
          <circle key={r} cx="278" cy="112" r={r} fill="#6fb8ff" opacity={0.14 + i * 0.1} />
        ))}
        <g stroke="#cfe6ff" strokeWidth="2.5" strokeLinecap="round">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${222 + ((i * 37) % 116)} ${52 + ((i * 53) % 108)}l-5 13`} />
          ))}
        </g>
      </g>
      <g transform="translate(118 116)">
        <path d="M0 34S-19 15-19 0a19 19 0 0 1 38 0C19 15 0 34 0 34Z" fill="#ffd15c" />
        <circle r="7" fill="#6b3d00" />
      </g>
      <g>
        <rect x="42" y="174" width="222" height="50" rx="14" fill="#fff" />
        <circle cx="67" cy="199" r="14" fill="#17b890" />
        <path d="m61 199 4 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="91" y="195" fontSize="12.5" fontWeight="700" fill="#0c2b30">Heavy rain detected</text>
        <text x="91" y="211" fontSize="11.5" fill="#4b666b">Payout sent, no claim needed</text>
      </g>
    </>
  )
}

const Flag = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="#ff4d6a" fillOpacity=".16" stroke="#ff4d6a" strokeWidth="2" strokeDasharray="5 4" />
    <rect x={x + w - children.length * 6.2 - 6} y={y - 10} width={children.length * 6.2 + 14} height="18" rx="9" fill="#ff4d6a" />
    <text x={x + w - children.length * 6.2 + 1} y={y + 3} fontSize="10.5" fontWeight="700" fill="#fff">{children}</text>
  </g>
)

function DeceptiScan() {
  return (
    <>
      <rect x="20" y="26" width="360" height="212" rx="16" fill="#f7f7fc" />
      <path d="M20 42a16 16 0 0 1 16-16h328a16 16 0 0 1 16 16v12H20Z" fill="#dfe0ee" />
      {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => <circle key={c} cx={38 + i * 14} cy="40" r="4.5" fill={c} />)}
      <rect x="96" y="33" width="190" height="14" rx="7" fill="#fff" />
      <rect x="40" y="70" width="132" height="13" rx="4" fill="#33344e" />
      <rect x="40" y="92" width="186" height="6" rx="3" fill="#c3c5d8" />
      <rect x="40" y="104" width="160" height="6" rx="3" fill="#c3c5d8" />
      <rect x="48" y="132" width="150" height="7" rx="3" fill="#8f91ab" />
      <Flag x={38} y={122} w={196} h={27}>False urgency</Flag>
      <rect x="48" y="173" width="10" height="10" rx="2.5" fill="#4f46e5" />
      <rect x="66" y="175" width="120" height="6" rx="3" fill="#a9abc2" />
      <Flag x={38} y={164} w={196} h={27}>Hidden fee</Flag>
      <rect x="40" y="206" width="92" height="20" rx="10" fill="#4f46e5" />
      <g transform="translate(306 146)">
        <rect x="-54" y="-72" width="110" height="146" rx="16" fill="#1c1656" />
        <path d="M-33 6a34 34 0 1 1 66 0" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="9" strokeLinecap="round" />
        <path d="M-33 6a34 34 0 0 1 57-29" fill="none" stroke="#ff4d6a" strokeWidth="9" strokeLinecap="round" />
        <text textAnchor="middle" y="6" fontSize="27" fontWeight="700" fill="#fff">8</text>
        <text textAnchor="middle" y="34" fontSize="11" fontWeight="600" fill="#fff">High risk</text>
        <text textAnchor="middle" y="51" fontSize="10" fill="#c5c0ff">2 patterns found</text>
      </g>
    </>
  )
}

const Node = ({ x, y, w, title, sub, color }: { x: number; y: number; w: number; title: string; sub: string; color: string }) => (
  <g>
    <rect x={x} y={y} width={w} height="48" rx="13" fill="#fff" />
    <rect x={x + 10} y={y + 12} width="5" height="24" rx="2.5" fill={color} />
    <text x={x + 24} y={y + 22} fontSize="12.5" fontWeight="700" fill="#3a1a06">{title}</text>
    <text x={x + 24} y={y + 37} fontSize="10.5" fill="#7c5a44">{sub}</text>
  </g>
)

function Recova() {
  return (
    <>
      <g fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="6 6" style={{ animation: 'dash 1.6s linear infinite' }}>
        <path d="M150 66h40a14 14 0 0 1 14 14v0a14 14 0 0 0 14 14h16" />
        <path d="M300 118v18a14 14 0 0 1-14 14h-86" />
        <path d="M110 174v14a14 14 0 0 0 14 14h110" />
      </g>
      <Node x={22} y={42} w={132} title="Payment failed" sub="Insufficient funds" color="#e2483d" />
      <Node x={232} y={70} w={146} title="LLM agent" sub="Proposes a retry" color="#8d59c4" />
      <Node x={52} y={126} w={148} title="Policy guard" sub="Checks every rule" color="#f0822a" />
      <Node x={232} y={178} w={146} title="Retry at 10 am" sub="Outside quiet hours" color="#17a673" />
    </>
  )
}

const ART: Record<string, () => ReactNode> = { echotag: EchoTag, rydex: Rydex, deceptiscan: DeceptiScan, recova: Recova }

export default function ProjectArt({ id, className }: { id: string; className?: string }) {
  const Art = ART[id]
  return Art ? <svg viewBox="0 0 400 264" className={className} aria-hidden="true"><Art /></svg> : null
}
