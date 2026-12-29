import { Check } from 'lucide-react'
import { Bar } from './Shell'
import Wallpaper from '../components/Wallpaper'
import { WALLPAPERS } from '../data/wallpapers'
import { useDesktopStore } from '../Store/useDesktopStore'

export default function Photos() {
  const { wallpaper, setWallpaper } = useDesktopStore()
  return (
    <div className="flex h-full flex-col">
      <Bar title="Wallpapers" subtitle="Pick one for the desktop" />
      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto border-t border-line bg-win p-5">
      <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @2xl:grid-cols-3">
        {WALLPAPERS.map((w) => (
          <button key={w.id} aria-pressed={wallpaper === w.id} onClick={() => setWallpaper(w.id)} className="group">
            <span className={`relative block aspect-[8/5] overflow-hidden rounded-2xl shadow-md ${wallpaper === w.id ? 'ring-3 ring-accent ring-offset-2 ring-offset-win' : ''}`}>
              <Wallpaper id={w.id} thumb className="size-full transition-transform duration-300 group-hover:scale-105" />
              {wallpaper === w.id && <Check size={24} className="absolute right-2 bottom-2 rounded-full bg-accent p-1 text-white" />}
            </span>
            <span className="mt-1.5 block text-[13px] font-medium">{w.name}</span>
          </button>
        ))}
      </div>
      </div>
    </div>
  )
}
