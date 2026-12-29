import { useEffect, useState } from 'react'
import MenuBar from '../menuBar/MenuBar'
import Dock from '../dock/Dock'
import Window from '../Window/Window'
import Wallpaper from '../Wallpaper'
import AppIcon from '../AppIcon'
import Spotlight from '../overlays/Spotlight'
import Launchpad from '../overlays/Launchpad'
import ControlCenter from '../overlays/ControlCenter'
import Welcome from '../overlays/Welcome'
import Widgets from './Widgets'
import AppView from '../../apps/AppView'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { selectActive, useWindowStore } from '../../Store/windowStore'

const SHORTCUTS: { icon: string; label: string; app: string; route?: string }[] = [
  { icon: 'pdf', label: 'Resume.pdf', app: 'resume' },
  { icon: 'folder', label: 'Projects', app: 'finder', route: 'projects' },
  { icon: 'folder', label: 'Certificates', app: 'finder', route: 'certificates' },
]

export default function Desktop() {
  const windows = useWindowStore((s) => s.windows)
  const activeId = useWindowStore(selectActive)?.id
  const openApp = useWindowStore((s) => s.openApp)
  const { wallpaper, brightness, locked, theme, setTheme, overlay, setOverlay } = useDesktopStore()
  const [selected, setSelected] = useState<string | null>(null)
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)

  // Greet visitors with About Me instead of an empty desktop
  useEffect(() => {
    if (!locked && !useWindowStore.getState().windows.length) openApp('about')
  }, [locked, openApp])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const { overlay: current } = useDesktopStore.getState()
      if (e.key === 'Escape') setMenu(null)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOverlay(current === 'spotlight' ? null : 'spotlight')
      } else if (e.key === 'Escape' && current) {
        setOverlay(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOverlay])

  const contextItems = [
    { label: 'About Me', run: () => openApp('about') },
    { label: 'View Projects', run: () => openApp('appstore') },
    { label: 'Open Resume', run: () => openApp('resume') },
    { label: 'Change Wallpaper…', run: () => openApp('photos') },
    { label: theme === 'dark' ? 'Use Light Appearance' : 'Use Dark Appearance', run: () => setTheme(theme === 'dark' ? 'light' : 'dark') },
    { label: 'System Settings…', run: () => openApp('settings') },
  ]

  return (
    <main className="relative h-full w-full overflow-hidden" onPointerDown={() => { setSelected(null); setMenu(null) }}>
      <Wallpaper id={wallpaper} className="absolute inset-0 size-full" />
      <div
        className="absolute inset-0"
        onContextMenu={(e) => {
          e.preventDefault()
          setMenu({ x: Math.min(e.clientX, window.innerWidth - 230), y: Math.min(e.clientY, window.innerHeight - 220) })
        }}
      />
      <Widgets />
      <MenuBar />

      <div className="absolute top-11 right-4 flex flex-col items-center gap-3">
        {SHORTCUTS.map((s) => (
          <button
            key={s.label}
            onPointerDown={(e) => {
              e.stopPropagation()
              setSelected(s.label)
            }}
            // detail is 0 when the click came from the keyboard
            onClick={(e) => e.detail === 0 && openApp(s.app, s.route)}
            onDoubleClick={() => openApp(s.app, s.route)}
            className="flex w-24 flex-col items-center gap-1 rounded-lg p-1"
          >
            <AppIcon id={s.icon} className={`size-[60px] rounded-lg drop-shadow-[0_4px_8px_rgb(4_6_30/.35)] ${selected === s.label ? 'bg-black/25' : ''}`} />
            <span
              className={`rounded px-1.5 text-xs font-medium text-white ${selected === s.label ? 'bg-accent' : 'on-wall'}`}
            >
              {s.label}
            </span>
          </button>
        ))}
      </div>

      {windows.map((w) => (
        <Window key={w.id} data={w} active={w.id === activeId}>
          <AppView id={w.id} />
        </Window>
      ))}

      {menu && (
        <div role="menu" style={{ left: menu.x, top: menu.y }} onPointerDown={(e) => e.stopPropagation()} className="menu fixed z-[9980] w-56 rounded-xl p-1.5 text-[13px] [animation:fade-in_.1s]">
          {contextItems.map((it) => (
            <button key={it.label} role="menuitem" onClick={() => { setMenu(null); it.run() }} className="block w-full rounded-md px-2.5 py-1 hover:bg-accent hover:text-white">
              {it.label}
            </button>
          ))}
        </div>
      )}
      {overlay === 'launchpad' && <Launchpad />}
      <Dock />
      {overlay === 'control' && <ControlCenter />}
      {!locked && <Welcome />}
      {overlay === 'spotlight' && <Spotlight />}
      {brightness < 100 && <div className="pointer-events-none fixed inset-0 z-[15000] bg-black" style={{ opacity: (100 - brightness) / 100 }} />}
    </main>
  )
}
