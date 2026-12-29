import type { ReactNode } from 'react'

const flat = (id: string, a: string, b: string) => (
  <>
    <defs>
      <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect width="100" height="100" rx="23" fill={`url(#g-${id})`} />
  </>
)

// Documents and folders are objects, not app tiles, so they get no glass finish
const FLAT = new Set(['folder', 'pdf', 'certificate'])

const stroke = { fill: 'none', stroke: '#fff', strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const petals = ['#f7b32b', '#a5cb3a', '#3fb886', '#2fa5c9', '#4a6fd6', '#8d59c4', '#d94f8a', '#ee6a3b']

const icons: Record<string, () => ReactNode> = {
  finder: () => (
    <>
      {flat('finder', '#e9f4ff', '#c4dcf7')}
      <path d="M52 0H23A23 23 0 0 0 0 23v54a23 23 0 0 0 23 23h34c-4-12-6-24-6-38H40C40 38 44 18 52 0Z" fill="#2e86f0" />
      <path d="M28 32v11M72 32v11" stroke="#12305e" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 66c16 15 40 15 56 0" fill="none" stroke="#12305e" strokeWidth="5.5" strokeLinecap="round" />
    </>
  ),
  appstore: () => (
    <>
      {flat('appstore', '#35b6fb', '#1a5df0')}
      <path d="M56 24 32 68M44 24l24 44M22 62h34M68 62h10" {...stroke} strokeWidth="8" />
      <path d="m28 74-2 4M72 74l2 4" {...stroke} strokeWidth="8" />
    </>
  ),
  resume: () => (
    <>
      {flat('resume', '#ffb45e', '#ec5f3a')}
      <path filter="url(#icon-lift)" d="M29 17h29l15 15v47a5 5 0 0 1-5 5H29a5 5 0 0 1-5-5V22a5 5 0 0 1 5-5Z" fill="#fff" />
      <path d="M58 17v11a4 4 0 0 0 4 4h11Z" fill="#ffd2b0" />
      <circle cx="37" cy="37" r="6" fill="#ec5f3a" />
      <path d="M34 52h29M34 61h29M34 70h19" stroke="#d9a58c" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  notes: () => (
    <>
      <clipPath id="nclip"><rect width="100" height="100" rx="23" /></clipPath>
      <g clipPath="url(#nclip)">
        <rect width="100" height="100" fill="#fffdf5" />
        <rect width="100" height="29" fill="#fbc936" />
        <path d="M0 33h100" stroke="#c9c2ad" strokeWidth="2.5" strokeDasharray="1 6" strokeLinecap="round" />
        <path d="M18 50h64M18 65h64M18 80h40" stroke="#cfcabb" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </>
  ),
  safari: () => (
    <>
      {flat('safari', '#fdfdff', '#dfe4ec')}
      <defs>
        <linearGradient id="g-sea" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3fd0ff" />
          <stop offset="1" stopColor="#1557e6" />
        </linearGradient>
      </defs>
      <circle filter="url(#icon-lift)" cx="50" cy="50" r="39" fill="url(#g-sea)" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="1.2 7.44" opacity=".85" />
      <path d="M74 26 55 55 45 45Z" fill="#fa4b3e" />
      <path d="M26 74 45 45l10 10Z" fill="#fff" />
    </>
  ),
  mail: () => (
    <>
      {flat('mail', '#45c2fb', '#1c6df2')}
      <rect filter="url(#icon-lift)" x="16" y="28" width="68" height="46" rx="8" fill="#fff" />
      <path d="m20 33 25 23a7 7 0 0 0 10 0l25-23" fill="none" stroke="#2a7ff0" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  messages: () => (
    <>
      {flat('messages', '#69ea72', '#17b83e')}
      <path filter="url(#icon-lift)" d="M50 21c-19 0-34 12-34 27 0 9 5 16 13 21-1 5-3 8-6 11 7 0 13-3 17-7 3 1 7 1 10 1 19 0 34-12 34-26S69 21 50 21Z" fill="#fff" />
    </>
  ),
  contacts: () => (
    <>
      {flat('contacts', '#d9b48a', '#a97a4d')}
      <rect x="17" y="13" width="60" height="74" rx="8" fill="#fbf6ee" />
      <circle cx="47" cy="41" r="12" fill="#a08a72" />
      <path d="M25 72c1-13 10-19 22-19s21 6 22 19Z" fill="#a08a72" />
      <path d="M81 26v12M81 45v12M81 64v12" stroke="#fbf6ee" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  terminal: () => (
    <>
      {flat('terminal', '#4a4d57', '#16181d')}
      <rect x="7" y="7" width="86" height="86" rx="17" fill="#14161b" />
      <path d="m23 30 15 13-15 13M46 60h22" {...stroke} />
    </>
  ),
  photos: () => (
    <>
      {flat('photos', '#ffffff', '#eceef2')}
      <g style={{ mixBlendMode: 'multiply' }}>
        {petals.map((c, i) => (
          <rect key={c} x="39.5" y="13" width="21" height="35" rx="10.5" fill={c} opacity=".88" transform={`rotate(${i * 45} 50 50)`} />
        ))}
      </g>
    </>
  ),
  music: () => (
    <>
      {flat('music', '#ff6a78', '#ee2347')}
      <path d="M39 68V30l33-7v38" {...stroke} />
      <ellipse cx="31" cy="69" rx="10" ry="8" fill="#fff" />
      <ellipse cx="64" cy="62" rx="10" ry="8" fill="#fff" />
    </>
  ),
  calendar: () => {
    const d = new Date()
    return (
      <>
        {flat('calendar', '#ffffff', '#f0f1f4')}
        <text x="50" y="31" textAnchor="middle" fontSize="18" fontWeight="600" fill="#e8352e">
          {d.toLocaleDateString('en-US', { weekday: 'short' })}
        </text>
        <text x="50" y="80" textAnchor="middle" fontSize="52" fontWeight="300" fill="#22242a">
          {d.getDate()}
        </text>
      </>
    )
  },
  maps: () => (
    <>
      <clipPath id="mclip"><rect width="100" height="100" rx="23" /></clipPath>
      <g clipPath="url(#mclip)">
        <rect width="100" height="100" fill="#8fd48a" />
        <path d="M100 0H58c4 26-8 40-58 48v52h30c8-34 34-46 70-46Z" fill="#f5f1e6" />
        <path d="M100 66C66 66 48 78 42 100h58Z" fill="#74bdf5" />
        <path d="M-4 64C44 58 74 40 78-4" fill="none" stroke="#fbc02d" strokeWidth="9" />
      </g>
      <path filter="url(#icon-lift)" d="M50 82S28 60 28 43a22 22 0 0 1 44 0c0 17-22 39-22 39Z" fill="#ee3f36" />
      <circle cx="50" cy="43" r="8.5" fill="#fff" />
    </>
  ),
  weather: () => (
    <>
      {flat('weather', '#1f7fe8', '#74c4fb')}
      <circle cx="38" cy="39" r="17" fill="#ffd43b" />
      <path filter="url(#icon-lift)" d="M38 77a15 15 0 0 1 0-30c3 0 5 1 7 2a18 18 0 0 1 34 7 11 11 0 0 1-3 21Z" fill="#fff" />
    </>
  ),
  calculator: () => (
    <>
      {flat('calculator', '#5b5e68', '#26282e')}
      <rect x="18" y="15" width="64" height="17" rx="5" fill="#cfd4de" />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2, 3].map((c) => (
          <circle key={`${r}${c}`} cx={25.5 + c * 16.4} cy={46 + r * 16.4} r="6.4" fill={c === 3 ? '#ff9f1a' : '#9a9eaa'} />
        ))
      )}
    </>
  ),
  games: () => (
    <>
      {flat('games', '#a45cff', '#5a22d6')}
      <g filter="url(#icon-lift)">
        <path d="M31 33h38c13 0 19 12 20 28 1 12-9 16-16 8l-6-7H33l-6 7c-7 8-17 4-16-8 1-16 7-28 20-28Z" fill="#fff" />
      </g>
      <path d="M34 41v14M27 48h14" stroke="#6a2ee0" strokeWidth="5" strokeLinecap="round" />
      <circle cx="62" cy="52" r="4" fill="#ff5fa2" />
      <circle cx="71" cy="44" r="4" fill="#28c0a0" />
    </>
  ),
  settings: () => (
    <>
      {flat('settings', '#a4abb8', '#5d6472')}
      <circle cx="50" cy="50" r="33" fill="none" stroke="#eef0f4" strokeWidth="8" strokeDasharray="7 6.8" />
      <circle cx="50" cy="50" r="25" fill="none" stroke="#eef0f4" strokeWidth="6" />
      <path d="M50 50V26M50 50l21 12M50 50 29 62" stroke="#eef0f4" strokeWidth="5" />
      <circle cx="50" cy="50" r="7" fill="#eef0f4" />
    </>
  ),
  about: () => (
    <>
      <defs>
        <linearGradient id="g-about" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ff9d5c" />
          <stop offset=".5" stopColor="#d6447f" />
          <stop offset="1" stopColor="#4a35c9" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="23" fill="url(#g-about)" />
      <g filter="url(#icon-lift)" fill="#fff">
        <circle cx="50" cy="38" r="16" />
        <path d="M20 80c2-17 14-24 30-24s28 7 30 24Z" />
      </g>
    </>
  ),
  launchpad: () => (
    <>
      {flat('launchpad', '#dfe3ea', '#a9b0bd')}
      {['#ee4d41', '#fbb52c', '#38b86a', '#2e86f0', '#8d59c4', '#ec6a9c', '#33b5c9', '#f0813a', '#5d6472'].map((c, i) => (
        <rect key={c} x={19 + (i % 3) * 23} y={19 + Math.floor(i / 3) * 23} width="16" height="16" rx="4.5" fill={c} />
      ))}
    </>
  ),
  // Project icons
  echotag: () => (
    <>
      {flat('echotag', '#2a1f55', '#100b26')}
      <path d="M72 27H49a21 21 0 0 0-21 21v4a21 21 0 0 0 21 21h23" fill="none" stroke="#a07bff" strokeWidth="13" strokeLinecap="round" />
      <path d="m51 40 17 10-17 10Z" fill="#e2c8ff" />
    </>
  ),
  rydex: () => (
    <>
      {flat('rydex', '#19c3a0', '#0a6d78')}
      <path d="M18 60a32 32 0 0 1 64 0c-5-5-11-5-16 0-5-5-11-5-16 0-5-5-11-5-16 0-5-5-11-5-16 0Z" fill="#fff" />
      <path d="M50 60v15a6 6 0 0 0 12 0M50 28v-6" {...stroke} strokeWidth="5" />
    </>
  ),
  deceptiscan: () => (
    <>
      {flat('deceptiscan', '#6d63f5', '#3a2fc4')}
      <path d="M50 16 77 26v22c0 18-12 29-27 36-15-7-27-18-27-36V26Z" fill="#fff" />
      <path d="M33 48c9-13 25-13 34 0-9 13-25 13-34 0Z" fill="#4f46e5" />
      <circle cx="50" cy="48" r="5.5" fill="#fff" />
    </>
  ),
  recova: () => (
    <>
      {flat('recova', '#ffc24a', '#f0822a')}
      <path d="M75 40a28 28 0 0 0-50-3M25 60a28 28 0 0 0 50 3" {...stroke} strokeWidth="7" />
      <path d="M25 22v16h16M75 78V62H59" {...stroke} strokeWidth="7" />
      <path d="m41 50 7 7 12-13" {...stroke} strokeWidth="7" />
    </>
  ),
  folder: () => (
    <>
      <path d="M6 28a9 9 0 0 1 9-9h21c3 0 5 1 7 3l5 6h37a9 9 0 0 1 9 9v8H6Z" fill="#3f9de8" />
      <defs>
        <linearGradient id="g-folder" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#4aa9f2" />
        </linearGradient>
      </defs>
      <rect x="6" y="34" width="88" height="52" rx="8" fill="url(#g-folder)" />
      <path d="M12 35.5h76" stroke="#cdeaff" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  pdf: () => (
    <>
      <path d="M25 6h34l20 20v62a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6Z" fill="#fff" stroke="#c6cad3" strokeWidth="1.5" />
      <path d="M59 6v14a6 6 0 0 0 6 6h14Z" fill="#dfe3ea" />
      <path d="M30 38h38M30 48h38M30 58h24" stroke="#c6cad3" strokeWidth="4" strokeLinecap="round" />
      <rect x="19" y="68" width="60" height="19" fill="#e2483d" />
      <text x="49" y="82.5" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">PDF</text>
    </>
  ),
  certificate: () => (
    <>
      <rect x="8" y="16" width="84" height="58" rx="6" fill="#fffaf0" stroke="#d8c59a" strokeWidth="2" />
      <path d="M22 32h56M22 43h38M22 54h26" stroke="#d8c59a" strokeWidth="4" strokeLinecap="round" />
      <path d="m62 66-4 24 12-7 12 7-4-24Z" fill="#c23b3b" />
      <circle cx="70" cy="59" r="13" fill="#eeb12c" />
      <circle cx="70" cy="59" r="7" fill="#fbd873" />
    </>
  ),
}

export default function AppIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="icon-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity=".3" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".14" />
        </linearGradient>
        <linearGradient id="icon-rim" x1="0" y1="0" x2=".6" y2="1">
          <stop stopColor="#fff" stopOpacity=".85" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#fff" stopOpacity=".4" />
        </linearGradient>
        <filter id="icon-lift" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2" floodColor="#000" floodOpacity=".28" />
        </filter>
      </defs>
      {(icons[id] ?? icons.folder)()}
      {!FLAT.has(id) && (
        <>
          <rect width="100" height="100" rx="23" fill="url(#icon-gloss)" />
          <rect x=".9" y=".9" width="98.2" height="98.2" rx="22.2" fill="none" stroke="url(#icon-rim)" strokeWidth="1.8" />
        </>
      )}
    </svg>
  )
}
