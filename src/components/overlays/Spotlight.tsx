import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import AppIcon from '../AppIcon'
import { APPS } from '../../data/apps'
import { certificates, profile, projects, skills } from '../../data/portfolio'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { useWindowStore } from '../../Store/windowStore'

interface Hit {
  icon: string
  title: string
  kind: string
  keywords?: string
  run: () => void
}

export default function Spotlight() {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const setOverlay = useDesktopStore((s) => s.setOverlay)
  const openApp = useWindowStore((s) => s.openApp)

  useEffect(() => input.current?.focus(), [])

  const all: Hit[] = [
    ...projects.map((p) => ({
      icon: p.id, title: p.name, kind: p.tagline, keywords: `${p.stack.join(' ')} ${p.category} project`,
      run: () => openApp('appstore', p.id),
    })),
    ...APPS.filter((a) => a.id !== 'about').map((a) => ({ icon: a.id, title: a.label, kind: 'App', run: () => openApp(a.id) })),
    { icon: 'about', title: profile.name, kind: profile.role, keywords: 'about me', run: () => openApp('about') },
    { icon: 'notes', title: 'Skills', kind: 'Note', keywords: skills.flatMap((s) => s.items).join(' '), run: () => openApp('notes', 'skills') },
    { icon: 'notes', title: 'Experience', kind: 'Note', keywords: 'work internship HackTheBox CodeAlpha', run: () => openApp('notes', 'experience') },
    { icon: 'notes', title: 'Education', kind: 'Note', keywords: 'SRM college CGPA degree', run: () => openApp('notes', 'education') },
    { icon: 'resume', title: 'Recruiter View', kind: 'Everything on one page', keywords: 'hire summary', run: () => window.location.assign('#recruiter') },
    { icon: 'games', title: 'Snake', kind: 'Game', run: () => openApp('games', 'snake') },
    { icon: 'games', title: 'Minesweeper', kind: 'Game', run: () => openApp('games', 'minesweeper') },
    ...certificates.map((c) => ({
      icon: 'certificate', title: c.name, kind: 'Certificate', keywords: c.note,
      run: () => void window.open(c.url, '_blank', 'noopener'),
    })),
  ]
  const q = query.trim().toLowerCase()
  const score = (h: Hit) => {
    const t = h.title.toLowerCase()
    if (t.startsWith(q)) return 3
    if (t.includes(q)) return 2
    return `${h.kind} ${h.keywords ?? ''}`.toLowerCase().includes(q) ? 1 : 0
  }
  const hits = q ? all.filter(score).sort((a, b) => score(b) - score(a)).slice(0, 7) : all.slice(0, 6)

  const go = (h?: Hit) => {
    if (!h) return
    setOverlay(null)
    h.run()
  }

  return (
    <div className="fixed inset-0 z-[10000] flex justify-center px-4 pt-[16vh]" onPointerDown={() => setOverlay(null)}>
      <div
        role="dialog"
        aria-label="Search"
        onPointerDown={(e) => e.stopPropagation()}
        className="menu h-fit w-full max-w-2xl overflow-hidden rounded-[26px] [animation:pop-in_.18s_ease-out]"
      >
        <label className="flex items-center gap-3 px-4">
          <Search size={20} className="shrink-0 opacity-60" />
          <input
            ref={input}
            value={query}
            placeholder="Search apps, projects and skills"
            aria-label="Search apps, projects and skills"
            onChange={(e) => {
              setQuery(e.target.value)
              setIndex(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, hits.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)) }
              if (e.key === 'Enter') go(hits[index])
            }}
            className="h-16 w-full bg-transparent text-2xl font-light tracking-tight outline-none placeholder:text-current placeholder:opacity-50"
          />
        </label>
        <div className="border-t border-line p-2">
          {hits.map((h, i) => (
            <button
              key={h.title + h.kind}
              onClick={() => go(h)}
              onPointerMove={() => setIndex(i)}
              className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 ${i === index ? 'bg-accent text-white' : ''}`}
            >
              <AppIcon id={h.icon} className="size-9 shrink-0" />
              <span className="shrink-0 font-medium">{h.title}</span>
              <span className="truncate text-[13px] opacity-75">{h.kind}</span>
            </button>
          ))}
          {!hits.length && <p className="px-3 py-4 opacity-70">Nothing matches “{query}”. Try a skill such as React or FastAPI.</p>}
        </div>
      </div>
    </div>
  )
}
