import { lazy, Suspense, useEffect, useSyncExternalStore } from 'react'
import Desktop from './components/desktop/Desktop'
import Phone from './components/mobile/Phone'
import Boot from './components/overlays/Boot'
import LockScreen from './components/overlays/LockScreen'
import { useDesktopStore } from './Store/useDesktopStore'
import { useIsPhone } from './hooks'

const Recruiter = lazy(() => import('./Recruiter'))

const onHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export default function App() {
  const isPhone = useIsPhone()
  // The address ending in #recruiter opens the one-page version, so it can be shared as a link
  const recruiter = useSyncExternalStore(onHash, () => window.location.hash === '#recruiter')
  const theme = useDesktopStore((s) => s.theme)
  const booting = useDesktopStore((s) => s.booting)
  const locked = useDesktopStore((s) => s.locked)
  const accent = useDesktopStore((s) => s.accent)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.setProperty('--accent', accent)
  }, [theme, accent])

  if (recruiter)
    return (
      <Suspense fallback={null}>
        <Recruiter />
      </Suspense>
    )

  return (
    <>
      <div inert={locked} className="h-full">{isPhone ? <Phone /> : <Desktop />}</div>
      {locked && !booting && <LockScreen />}
      {booting && <Boot />}
    </>
  )
}
