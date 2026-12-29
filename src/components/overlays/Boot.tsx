import { useEffect } from 'react'
import { reducedMotion } from '../../hooks'
import { useDesktopStore } from '../../Store/useDesktopStore'

/** Short startup screen, once per visit. Any click or key skips it. */
export default function Boot() {
  const finish = useDesktopStore((s) => s.finishBoot)
  useEffect(() => {
    const t = setTimeout(finish, reducedMotion() ? 0 : 1900)
    window.addEventListener('keydown', finish)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', finish)
    }
  }, [finish])
  return (
    <div role="status" aria-label="Starting up" onClick={finish} className="fixed inset-0 z-[30000] flex flex-col items-center justify-center gap-14 bg-black text-white">
      <svg viewBox="0 0 24 24" className="size-24 [animation:fade-in_.6s]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 21V4h6a4.5 4.5 0 0 1 0 9H7m6 0 5 8" pathLength="1" strokeDasharray="1" className="[animation:draw_.9s_ease-out]" />
      </svg>
      <span className="h-1.5 w-52 overflow-hidden rounded-full bg-white/25">
        <span className="block h-full origin-left rounded-full bg-white [animation:boot_1.7s_cubic-bezier(.5,.1,.4,1)_forwards]" />
      </span>
    </div>
  )
}
