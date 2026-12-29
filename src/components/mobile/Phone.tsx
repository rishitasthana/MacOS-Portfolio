import { useEffect, useState } from 'react'
import { ChevronLeft, Wifi } from 'lucide-react'
import Wallpaper from '../Wallpaper'
import AppIcon from '../AppIcon'
import Avatar from '../Avatar'
import Widgets from '../desktop/Widgets'
import AppView from '../../apps/AppView'
import { APPS, type AppMeta } from '../../data/apps'
import { profile } from '../../data/portfolio'
import { useNow } from '../../hooks'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { selectActive, useWindowStore } from '../../Store/windowStore'

// About Me has its own widget at the top, and iPhones have no Finder
const HOME_APPS = APPS.filter((a) => !a.phoneDock && a.id !== 'about' && a.id !== 'finder')
const BAR_APPS = APPS.filter((a) => a.phoneDock)

function Icon({ app, label = true }: { app: AppMeta; label?: boolean }) {
  const openApp = useWindowStore((s) => s.openApp)
  return (
    <button onClick={() => openApp(app.id)} aria-label={app.label} className="flex flex-col items-center gap-1.5 active:brightness-75">
      <AppIcon id={app.id} className="size-[62px] drop-shadow-[0_4px_8px_rgb(4_6_30/.3)]" />
      {label && <span className="on-wall text-xs font-medium text-white">{app.label}</span>}
    </button>
  )
}

export default function Phone() {
  const now = useNow()
  const wallpaper = useDesktopStore((s) => s.wallpaper)
  const active = useWindowStore(selectActive)
  const { openApp, closeWindow } = useWindowStore()
  const [closing, setClosing] = useState(false)
  // Apps grow out of the spot that was tapped
  const [origin, setOrigin] = useState('50% 50%')

  const goHome = () => {
    setClosing(true)
    window.setTimeout(() => {
      useWindowStore.getState().windows.forEach((w) => closeWindow(w.id))
      setClosing(false)
    }, 200)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && goHome()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <main className="on-phone fixed inset-0 overflow-hidden">
      <Wallpaper id={wallpaper} className="absolute inset-0 size-full" />

      <div
        inert={!!active}
        onPointerDownCapture={(e) => setOrigin(`${e.clientX}px ${e.clientY}px`)}
        className={`absolute inset-0 flex flex-col overflow-y-auto pt-[env(safe-area-inset-top)] pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,filter] duration-300 ${active && !closing ? 'scale-95 blur-sm' : ''}`}
      >
        <div className="on-wall flex h-11 shrink-0 items-center justify-between px-7 text-[15px] font-semibold text-white">
          <span className="tabular-nums">{now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/, '')}</span>
          <Wifi size={17} strokeWidth={2.6} />
        </div>
        <button onClick={() => openApp('about')} className="glass on-wall mx-5 mt-1 mb-3.5 flex items-center gap-3.5 rounded-[26px] p-3.5 active:brightness-90">
          <Avatar className="size-16" />
          <span>
            <span className="block text-xl font-semibold tracking-tight">{profile.name}</span>
            <span className="block text-sm">{profile.role}</span>
            <span className="block text-[13px]">{profile.status}</span>
          </span>
        </button>
        <Widgets phone />
        <a href="#recruiter" className="glass on-wall mx-5 mt-3.5 rounded-full py-2.5 text-center font-semibold active:brightness-90">Recruiter view</a>
        <div className="mt-5 grid grid-cols-4 gap-y-4 px-3">
          {HOME_APPS.map((a) => <Icon key={a.id} app={a} />)}
        </div>
        <div className="mt-auto px-3 pt-5">
          <nav aria-label="Dock" className="glass grid grid-cols-4 rounded-[32px] py-3.5">
            {BAR_APPS.map((a) => <Icon key={a.id} app={a} label={false} />)}
          </nav>
        </div>
      </div>

      {active && (
        <section
          key={active.id}
          role="dialog"
          aria-label={active.title}
          style={{ transformOrigin: origin }}
          className={`absolute inset-0 flex flex-col bg-win ${closing ? 'app-close' : 'app-open'}`}
        >
          <header className="relative flex h-[calc(48px+env(safe-area-inset-top))] shrink-0 items-center justify-center border-b border-line pt-[env(safe-area-inset-top)]">
            <button onClick={goHome} className="absolute left-1 flex h-11 items-center px-2 text-base text-link">
              <ChevronLeft size={22} /> Home
            </button>
            <h1 className="text-base font-semibold">{active.title}</h1>
          </header>
          <div className="window-content">
            <AppView id={active.id} />
          </div>
        </section>
      )}
    </main>
  )
}
