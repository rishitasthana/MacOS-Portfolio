import { useEffect, useState } from 'react'
import Wallpaper from '../Wallpaper'
import Avatar from '../Avatar'
import { profile } from '../../data/portfolio'
import { useNow, useIsPhone } from '../../hooks'
import { play } from '../../sound'
import { useDesktopStore } from '../../Store/useDesktopStore'

export default function LockScreen() {
  const now = useNow()
  const isPhone = useIsPhone()
  const wallpaper = useDesktopStore((s) => s.wallpaper)
  const setLocked = useDesktopStore((s) => s.setLocked)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(() => setLocked(false), 420)
    return () => clearTimeout(t)
  }, [leaving, setLocked])

  const enter = () => {
    if (leaving) return
    play('unlock')
    setLeaving(true)
  }

  return (
    <div className={`fixed inset-0 z-[20000] flex w-full cursor-default flex-col items-center overflow-hidden text-center text-white transition-[opacity,transform] duration-400 ease-in ${leaving ? (isPhone ? '-translate-y-full' : 'scale-105 opacity-0') : ''}`}>
      <Wallpaper id={wallpaper} className="absolute inset-0 size-full" />
      <span className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/45" />
      {/* Covers the whole screen, so a click anywhere enters */}
      <button
        autoFocus
        aria-label={`Enter ${profile.name}'s portfolio`}
        onClick={enter}
        onKeyDown={(e) => !['Tab', 'Shift'].includes(e.key) && enter()}
        className="absolute inset-0 z-1 cursor-default outline-none"
      />
      <span className="on-wall relative mt-[13vh] block text-xl font-medium">
        {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </span>
      <span className="on-wall relative block text-[clamp(84px,13vw,148px)] leading-none font-semibold tracking-tight tabular-nums opacity-95">
        {now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/, '')}
      </span>
      <span className="relative mt-auto mb-[6vh] flex flex-col items-center">
        <Avatar className="size-20 shadow-xl ring-2 ring-white/50" />
        <span className="on-wall mt-3 text-xl font-semibold">{profile.name}</span>
        <span className="on-wall">{profile.role}</span>
        <span className="glass mt-5 rounded-full px-5 py-2 font-medium">{isPhone ? 'Tap to open' : 'Click or press any key to enter'}</span>
        <a href="#recruiter" className="on-wall relative z-2 mt-3 rounded-full px-4 py-1.5 font-medium underline underline-offset-4 hover:bg-white/15">In a hurry? Recruiter view</a>
      </span>
    </div>
  )
}
