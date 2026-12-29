import { wallpaperById } from '../data/wallpapers'

export default function Wallpaper({ id, thumb, className = '' }: { id: string; thumb?: boolean; className?: string }) {
  const w = wallpaperById(id)
  return (
    <img
      key={w.id}
      src={thumb ? w.thumb : w.full}
      // The tiny version paints first, so the desktop is never blank
      style={thumb ? undefined : { background: `center / cover url(${w.thumb})` }}
      alt=""
      draggable={false}
      className={`object-cover ${className}`}
    />
  )
}
