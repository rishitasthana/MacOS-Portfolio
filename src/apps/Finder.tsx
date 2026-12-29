import { useState } from 'react'
import { AppWindow, Award, FileText, Folder } from 'lucide-react'
import AppIcon from '../components/AppIcon'
import { APPS } from '../data/apps'
import { certificates, projects } from '../data/portfolio'
import { useIsPhone } from '../hooks'
import { Bar, SideItem, Split } from './Shell'
import { useRoute, useWindowStore } from '../Store/windowStore'

const PLACES = [
  { id: 'projects', label: 'Projects', icon: Folder },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'applications', label: 'Applications', icon: AppWindow },
]

export default function Finder() {
  const route = useRoute('finder') ?? 'projects'
  const { setRoute, openApp } = useWindowStore()
  const [selected, setSelected] = useState<string | null>(null)
  const isPhone = useIsPhone()

  const files: { icon: string; name: string; open: () => void }[] =
    {
      projects: projects.map((p) => ({ icon: p.id, name: p.name, open: () => openApp('appstore', p.id) })),
      documents: [
        { icon: 'pdf', name: 'Resume.pdf', open: () => openApp('resume') },
        { icon: 'notes', name: 'Skills', open: () => openApp('notes', 'skills') },
        { icon: 'notes', name: 'Experience', open: () => openApp('notes', 'experience') },
        { icon: 'notes', name: 'Education', open: () => openApp('notes', 'education') },
      ],
      certificates: certificates.map((c) => ({
        icon: 'certificate', name: c.name, open: () => void window.open(c.url, '_blank', 'noopener'),
      })),
      applications: APPS.filter((a) => a.id !== 'finder').map((a) => ({ icon: a.id, name: a.label, open: () => openApp(a.id) })),
    }[route] ?? []

  return (
    <Split
      width="@xl:w-48"
      show="main"
      sidebar={
        <>
          <p className="mb-1 px-2.5 text-xs font-semibold text-dim">Favourites</p>
          {PLACES.map(({ id, label, icon: Icon }) => (
            <SideItem key={id} active={route === id} onClick={() => setRoute('finder', id)} icon={<Icon size={17} />}>{label}</SideItem>
          ))}
        </>
      }
    >
      <Bar inset="narrow" title={PLACES.find((p) => p.id === route)?.label} subtitle={`${files.length} items`} />
      <div className="flex shrink-0 gap-1.5 overflow-x-auto px-3 py-1.5 [scrollbar-width:none] @xl:hidden">
        {PLACES.map(({ id, label }) => (
          <button key={id} onClick={() => setRoute('finder', id)} aria-current={route === id} className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium ${route === id ? 'bg-accent text-white' : 'bg-card'}`}>{label}</button>
        ))}
      </div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col" onPointerDown={() => setSelected(null)}>
        <div className="scroll-thin grid flex-1 grid-cols-[repeat(auto-fill,minmax(116px,1fr))] content-start gap-2 overflow-y-auto p-4">
          {files.map((f) => (
            <button
              key={f.name}
              onPointerDown={(e) => { e.stopPropagation(); setSelected(f.name) }}
              onClick={(e) => (isPhone || e.detail === 0) && f.open()}
              onDoubleClick={() => !isPhone && f.open()}
              className="flex flex-col items-center gap-1.5 rounded-lg p-2"
            >
              <AppIcon id={f.icon} className={`size-[72px] rounded-xl ${selected === f.name ? 'bg-hover' : ''}`} />
              <span className={`line-clamp-3 rounded px-1.5 text-center text-[13px] ${selected === f.name ? 'bg-accent text-white' : ''}`}>{f.name}</span>
            </button>
          ))}
        </div>
        {!isPhone && <p className="shrink-0 border-t border-line px-4 py-1.5 text-center text-xs text-dim">Double-click to open</p>}
      </div>
    </Split>
  )
}
