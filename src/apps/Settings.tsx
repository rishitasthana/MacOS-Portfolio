import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { Bar } from './Shell'
import Avatar from '../components/Avatar'
import { profile } from '../data/portfolio'
import { useWindowStore } from '../Store/windowStore'
import Wallpaper from '../components/Wallpaper'
import { WALLPAPERS } from '../data/wallpapers'
import { useIsPhone } from '../hooks'
import { ACCENTS, useDesktopStore, type Theme } from '../Store/useDesktopStore'

const ACCENT_NAMES = ['Blue', 'Purple', 'Pink', 'Orange', 'Green', 'Graphite']

const Row = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-3 rounded-2xl bg-card p-4 @lg:grid-cols-[130px_1fr]">
    <h2 className="font-semibold">{title}</h2>
    <div>{children}</div>
  </section>
)

export default function Settings() {
  const { theme, setTheme, accent, setAccent, wallpaper, setWallpaper, dockSize, setDockSize, sound, setSound } = useDesktopStore()
  const isPhone = useIsPhone()
  const openApp = useWindowStore((s) => s.openApp)
  return (
    <div className="flex h-full flex-col">
      <Bar title="Settings" />
      <div className="scroll-thin min-h-0 flex-1 space-y-3 overflow-y-auto border-t border-line bg-win p-5">
      <button onClick={() => openApp('about')} className="flex w-full items-center gap-3.5 rounded-2xl bg-card p-4 hover:bg-hover">
        <Avatar className="size-14" />
        <span><span className="block text-lg font-semibold">{profile.name}</span><span className="block text-[13px] text-dim">{profile.role}</span></span>
      </button>
      <Row title="Appearance">
        <div className="flex gap-4">
          {(['light', 'dark'] as Theme[]).map((t) => (
            <button key={t} aria-pressed={theme === t} onClick={() => setTheme(t)} className="text-center text-[13px] capitalize">
              <span className={`mb-1.5 block h-16 w-24 overflow-hidden rounded-lg p-2 ${theme === t ? 'ring-3 ring-accent' : 'ring-1 ring-line'} ${t === 'dark' ? 'bg-[#343b57]' : 'bg-[#b9cbe6]'}`}>
                <span className={`block h-full rounded-t-md p-1.5 ${t === 'dark' ? 'bg-[#1d1f26]' : 'bg-white'}`}>
                  <span className="block h-1.5 w-8 rounded bg-accent" />
                </span>
              </span>
              {t}
            </button>
          ))}
        </div>
      </Row>
      <Row title="Accent colour">
        <div className="flex gap-3">
          {ACCENTS.map((c, i) => (
            <button key={c} aria-label={ACCENT_NAMES[i]} aria-pressed={accent === c} onClick={() => setAccent(c)} style={{ background: c }} className="grid size-8 place-items-center rounded-full text-white">
              {accent === c && <Check size={17} strokeWidth={3} />}
            </button>
          ))}
        </div>
      </Row>
      <Row title="Sound effects">
        <button role="switch" aria-checked={sound} aria-label="Sound effects" onClick={() => setSound(!sound)} className={`relative h-7 w-12 rounded-full transition-colors ${sound ? 'bg-accent' : 'bg-dim/50'}`}>
          <span className={`absolute top-0.5 left-0.5 size-6 rounded-full bg-white shadow transition-transform ${sound ? 'translate-x-5' : ''}`} />
        </button>
      </Row>
      {!isPhone && (
        <Row title="Dock size">
          <input type="range" min="36" max="72" value={dockSize} onChange={(e) => setDockSize(+e.target.value)} aria-label="Dock size" className="w-full max-w-64 accent-accent" />
        </Row>
      )}
      <Row title="Wallpaper">
        <div className="grid grid-cols-3 gap-3">
          {WALLPAPERS.map((w) => (
            <button key={w.id} aria-label={w.name} aria-pressed={wallpaper === w.id} onClick={() => setWallpaper(w.id)} className={`aspect-[8/5] overflow-hidden rounded-lg ${wallpaper === w.id ? 'ring-3 ring-accent' : ''}`}>
              <Wallpaper id={w.id} thumb className="size-full" />
            </button>
          ))}
        </div>
      </Row>
      </div>
    </div>
  )
}
