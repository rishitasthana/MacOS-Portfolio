import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'

const views: Record<string, LazyExoticComponent<ComponentType>> = {
  finder: lazy(() => import('./Finder')),
  about: lazy(() => import('./About')),
  appstore: lazy(() => import('./AppStore')),
  resume: lazy(() => import('./Resume')),
  notes: lazy(() => import('./Notes')),
  safari: lazy(() => import('./Safari')),
  mail: lazy(() => import('./Mail')),
  messages: lazy(() => import('./Messages')),
  contacts: lazy(() => import('./Contacts')),
  terminal: lazy(() => import('./Terminal')),
  photos: lazy(() => import('./Photos')),
  music: lazy(() => import('./Music')),
  calendar: lazy(() => import('./Calendar')),
  maps: lazy(() => import('./Maps')),
  weather: lazy(() => import('./Weather')),
  calculator: lazy(() => import('./Calculator')),
  games: lazy(() => import('./Games')),
  settings: lazy(() => import('./Settings')),
}

export default function AppView({ id }: { id: string }) {
  const View = views[id]
  return (
    <Suspense fallback={<p className="p-6 text-dim">Opening…</p>}>
      <View />
    </Suspense>
  )
}
