import { useState } from 'react'
import { Search } from 'lucide-react'
import AppIcon from '../AppIcon'
import { APPS } from '../../data/apps'
import { projects } from '../../data/portfolio'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { useWindowStore } from '../../Store/windowStore'

export default function Launchpad() {
  const [query, setQuery] = useState('')
  const setOverlay = useDesktopStore((s) => s.setOverlay)
  const openApp = useWindowStore((s) => s.openApp)
  const entries = [
    ...APPS.map((a) => ({ id: a.id, label: a.label, run: () => openApp(a.id) })),
    ...projects.map((p) => ({ id: p.id, label: p.name, run: () => openApp('appstore', p.id) })),
  ].filter((e) => e.label.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div
      role="dialog"
      aria-label="Launchpad"
      onClick={() => setOverlay(null)}
      className="fixed inset-0 z-[9990] flex flex-col items-center gap-10 overflow-y-auto bg-[#0b0926]/35 px-8 pt-16 pb-32 text-white backdrop-blur-[50px] backdrop-saturate-150 [animation:zoom-out_.25s_ease-out]"
    >
      <label className="glass flex h-9 w-64 shrink-0 items-center gap-2 rounded-full px-3.5" onClick={(e) => e.stopPropagation()}>
        <Search size={15} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || !entries[0]) return
            setOverlay(null)
            entries[0].run()
          }}
          placeholder="Search"
          aria-label="Search apps"
          className="w-full bg-transparent outline-none placeholder:text-white/75"
        />
      </label>
      <div className="grid w-full max-w-5xl grid-cols-5 gap-x-4 gap-y-7 lg:grid-cols-7">
        {entries.map((e) => (
          <button key={e.id} onClick={e.run} className="group flex flex-col items-center gap-2.5 rounded-2xl p-1">
            <AppIcon id={e.id} className="size-[78px] drop-shadow-[0_6px_12px_rgb(4_6_30/.4)] transition-transform duration-150 group-hover:scale-108" />
            <span className="on-wall text-[13px] font-medium">{e.label}</span>
          </button>
        ))}
      </div>
      {!entries.length && <p>No apps match “{query}”.</p>}
    </div>
  )
}
