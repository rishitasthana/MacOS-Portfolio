import { Github, Images, Linkedin, Lock, Mail, Moon, Sun, SunDim } from 'lucide-react'
import Wallpaper from '../Wallpaper'
import { WALLPAPERS } from '../../data/wallpapers'
import { profile } from '../../data/portfolio'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { useWindowStore } from '../../Store/windowStore'

const tile = 'rounded-2xl bg-side p-3 shadow-[inset_0_0_0_.5px_var(--rim)]'
const round = 'grid size-9 shrink-0 place-items-center rounded-full'

export default function ControlCenter() {
  const { theme, setTheme, wallpaper, setWallpaper, brightness, setBrightness, dockSize, setDockSize, setOverlay, setLocked } = useDesktopStore()
  const openApp = useWindowStore((s) => s.openApp)
  const dark = theme === 'dark'
  const links = [
    { label: 'GitHub', icon: Github, href: profile.github },
    { label: 'LinkedIn', icon: Linkedin, href: profile.linkedin },
  ]
  const nextWallpaper = () =>
    setWallpaper(WALLPAPERS[(WALLPAPERS.findIndex((w) => w.id === wallpaper) + 1) % WALLPAPERS.length].id)

  return (
    <div className="fixed inset-0 z-[9995]" onPointerDown={() => setOverlay(null)}>
      <div
        role="dialog"
        aria-label="Control Center"
        onPointerDown={(e) => e.stopPropagation()}
        className="menu absolute top-9 right-2 grid w-80 grid-cols-2 gap-2.5 rounded-[26px] p-3 text-[13px] [animation:pop-in_.18s_ease-out]"
      >
        <div className={`${tile} flex flex-col gap-2.5`}>
          {links.map(({ label, icon: Icon, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-medium">
              <span className={`${round} bg-accent text-white`}><Icon size={17} /></span> {label}
            </a>
          ))}
          <button onClick={() => { setOverlay(null); openApp('mail') }} className="flex items-center gap-2.5 font-medium">
            <span className={`${round} bg-accent text-white`}><Mail size={17} /></span> Email
          </button>
        </div>
        <div className="grid gap-2.5">
          <button aria-pressed={dark} onClick={() => setTheme(dark ? 'light' : 'dark')} className={`${tile} flex items-center gap-2.5 font-medium`}>
            <span className={`${round} ${dark ? 'bg-white text-slate-900' : 'bg-hover'}`}>{dark ? <Moon size={17} /> : <Sun size={17} />}</span>
            {dark ? 'Dark' : 'Light'}
          </button>
          <button onClick={() => setLocked(true)} className={`${tile} flex items-center gap-2.5 font-medium`}>
            <span className={`${round} bg-hover`}><Lock size={16} /></span> Lock
          </button>
        </div>
        <label className={`${tile} col-span-2`}>
          <span className="mb-1.5 flex items-center gap-1.5 font-medium"><SunDim size={15} /> Display</span>
          <input type="range" min="40" max="100" value={brightness} onChange={(e) => setBrightness(+e.target.value)} aria-label="Display brightness" className="block w-full accent-accent" />
        </label>
        <label className={`${tile} col-span-2`}>
          <span className="mb-1.5 block font-medium">Dock size</span>
          <input type="range" min="36" max="72" value={dockSize} onChange={(e) => setDockSize(+e.target.value)} aria-label="Dock size" className="block w-full accent-accent" />
        </label>
        <button onClick={nextWallpaper} className={`${tile} col-span-2 flex items-center gap-3 font-medium`}>
          <Wallpaper id={wallpaper} thumb className="h-11 w-[70px] rounded-lg" />
          <span className="flex-1">Next wallpaper</span>
          <Images size={17} />
        </button>
      </div>
    </div>
  )
}
