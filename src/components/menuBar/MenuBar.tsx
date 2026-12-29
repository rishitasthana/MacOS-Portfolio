import { useEffect, useRef, useState } from 'react'
import { Search, SlidersHorizontal, Volume2, VolumeX, Wifi } from 'lucide-react'
import { profile } from '../../data/portfolio'
import { APPS } from '../../data/apps'
import { useNow } from '../../hooks'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { selectActive, useWindowStore } from '../../Store/windowStore'

type Item = { label: string; run: () => void; disabled?: boolean } | '-'

const open = (url: string) => window.open(url, '_blank', 'noopener')

export default function MenuBar() {
  const now = useNow()
  const [menu, setMenu] = useState<string | null>(null)
  const bar = useRef<HTMLElement>(null)
  const active = useWindowStore(selectActive)
  const windows = useWindowStore((s) => s.windows)
  const { openApp, closeWindow, minimizeWindow, toggleMaximize } = useWindowStore()
  const { theme, setTheme, overlay, setOverlay, setLocked, sound, setSound, restart } = useDesktopStore()
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  useEffect(() => {
    if (!menu) return
    const onDown = (e: PointerEvent) => !bar.current?.contains(e.target as Node) && setMenu(null)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const withActive = (fn: (id: string) => void) => ({
    disabled: !active,
    run: () => active && fn(active.id),
  })

  const menus: { id: string; label: React.ReactNode; name: string; items: Item[] }[] = [
    {
      id: 'home',
      name: 'Main menu',
      label: (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 21V4h6a4.500 4.500 0 0 1 0 9H7m6 0 5 8" />
        </svg>
      ),
      items: [
        { label: `About ${profile.firstName}`, run: () => openApp('about') },
        { label: 'System Settings…', run: () => openApp('settings') },
        '-',
        { label: 'All Apps', run: () => setOverlay('launchpad') },
        '-',
        { label: 'Close All Windows', disabled: !windows.length, run: () => windows.forEach((w) => closeWindow(w.id)) },
        '-',
        { label: 'Restart…', run: restart },
        { label: 'Lock Screen', run: () => setLocked(true) },
      ],
    },
    {
      id: 'app',
      name: active?.title ?? 'Finder',
      label: <strong className="font-bold">{active?.title ?? 'Finder'}</strong>,
      items: [
        { label: active ? `Close ${active.title}` : 'Close', ...withActive(closeWindow) },
      ],
    },
    {
      id: 'file',
      name: 'File',
      label: 'File',
      items: [
        { label: 'View Projects', run: () => openApp('appstore') },
        { label: 'Open Resume', run: () => openApp('resume') },
        { label: 'New Message…', run: () => openApp('mail') },
        '-',
        { label: 'Download Resume', run: () => open(profile.resume) },
      ],
    },
    {
      id: 'view',
      name: 'View',
      label: 'View',
      items: [
        { label: theme === 'dark' ? 'Use Light Appearance' : 'Use Dark Appearance', run: toggleTheme },
        { label: 'Change Wallpaper…', run: () => openApp('photos') },
      ],
    },
    {
      id: 'window',
      name: 'Window',
      label: 'Window',
      items: [
        { label: 'Minimize', ...withActive(minimizeWindow) },
        { label: 'Zoom', ...withActive(toggleMaximize) },
        ...(windows.length
          ? (['-', ...windows.map((w) => ({ label: w.title, run: () => openApp(w.id) }))] as Item[])
          : []),
      ],
    },
    {
      id: 'connect',
      name: 'Connect',
      label: 'Connect',
      items: [
        { label: 'GitHub', run: () => open(profile.github) },
        { label: 'LinkedIn', run: () => open(profile.linkedin) },
        { label: 'Email', run: () => openApp('mail') },
        '-',
        { label: 'Recruiter View', run: () => window.location.assign('#recruiter') },
      ],
    },
  ]

  return (
    <header ref={bar} className="on-wall fixed inset-x-0 top-0 z-[9999] flex h-7 items-center justify-between bg-linear-to-b from-black/35 to-black/10 px-2 text-[13px] font-medium text-white backdrop-blur-md select-none">
      <div className="flex h-full items-center">
        {menus.map((m) => (
          <div key={m.id} className="relative h-full">
            <button
              aria-haspopup="menu"
              aria-expanded={menu === m.id}
              aria-label={m.name}
              onClick={() => setMenu(menu === m.id ? null : m.id)}
              onPointerEnter={() => menu && setMenu(m.id)}
              className={`flex h-full items-center rounded px-2.5 ${menu === m.id ? 'bg-white/25' : ''}`}
            >
              <span>{m.label}</span>
            </button>
            {menu === m.id && (
              <div role="menu" className="menu absolute top-full left-0 mt-1 min-w-56 rounded-xl p-1.5 font-normal [animation:fade-in_.12s] [text-shadow:none]">
                {m.items.map((it, i) =>
                  it === '-' ? (
                    <hr key={i} className="mx-2 my-1 border-line" />
                  ) : (
                    <button
                      key={i}
                      role="menuitem"
                      disabled={it.disabled}
                      onClick={() => {
                        setMenu(null)
                        it.run()
                      }}
                      className="block w-full rounded-md px-2.5 py-1 whitespace-nowrap enabled:hover:bg-accent enabled:hover:text-white disabled:cursor-default disabled:opacity-40"
                    >
                      {it.label}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex h-full items-center gap-1">
        <a href="#recruiter" className="mr-1 rounded-full bg-white px-3 py-0.5 text-xs font-semibold text-slate-900 [text-shadow:none] hover:bg-white/85">Recruiter view</a>
        <span title="Online" className="grid h-full w-7 place-items-center"><Wifi size={16} strokeWidth={2.4} /></span>
        <button onClick={() => setSound(!sound)} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} title={sound ? 'Sound on' : 'Sound off'} className="grid h-full w-8 place-items-center rounded hover:bg-white/15">
          {sound ? <Volume2 size={16} strokeWidth={2.4} /> : <VolumeX size={16} strokeWidth={2.4} />}
        </button>
        <button onClick={() => setOverlay('spotlight')} aria-label={`Search ${APPS.length} apps and projects`} title="Search (Ctrl K)" className="grid h-full w-8 place-items-center rounded hover:bg-white/15">
          <Search size={15} strokeWidth={2.4} />
        </button>
        <button id="control-button" onClick={() => setOverlay(overlay === 'control' ? null : 'control')} aria-label="Control Center" aria-expanded={overlay === 'control'} className={`grid h-full w-8 place-items-center rounded hover:bg-white/15 ${overlay === 'control' ? 'bg-white/25' : ''}`}>
          <SlidersHorizontal size={15} strokeWidth={2.4} />
        </button>
        <button onClick={() => openApp('calendar')} className="h-full rounded px-2 tabular-nums hover:bg-white/15">
          {now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}&ensp;
          {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
        </button>
      </div>
    </header>
  )
}
