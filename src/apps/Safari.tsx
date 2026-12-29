import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, Lock } from 'lucide-react'
import { profile, projects } from '../data/portfolio'
import AppIcon from '../components/AppIcon'
import { useRoute, useWindowStore } from '../Store/windowStore'
import Wallpaper from '../components/Wallpaper'
import { useDesktopStore } from '../Store/useDesktopStore'
import { iconBtn } from './Shell'
import Heatmap from '../components/Heatmap'
import { useContributions } from '../contributions'
import RepoList from './RepoList'

const favourites = [
  { label: 'LinkedIn', url: profile.linkedin, mark: 'in', color: '#0a66c2' },
  ...projects.map((p) => ({ label: p.name, url: p.repo, icon: p.id, mark: '', color: '' })),
]

export default function Safari() {
  const github = useRoute('safari') === 'github'
  const setRoute = useWindowStore((s) => s.setRoute)
  const wallpaper = useDesktopStore((s) => s.wallpaper)
  const activity = useContributions()
  const [address, setAddress] = useState('')

  // Other sites can't be shown inside a page, so searches and links open in a real tab
  const go = (e: React.FormEvent) => {
    e.preventDefault()
    const q = address.trim()
    if (!q) return
    const isUrl = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(q)
    window.open(isUrl ? q.replace(/^(?!https?:)/i, 'https://') : `https://www.google.com/search?q=${encodeURIComponent(q)}`, '_blank', 'noopener')
  }

  const tile = 'flex flex-col items-center gap-2 rounded-2xl p-2.5 text-[13px] font-medium text-white on-wall hover:bg-white/15'
  return (
    <div className="flex h-full flex-col">
      <form onSubmit={go} className="flex h-[53px] shrink-0 items-center gap-2 pr-3 pl-24 phone:pl-2">
        <button type="button" aria-label="Back to start page" disabled={!github} onClick={() => setRoute('safari', undefined)} className={iconBtn}>
          <ChevronLeft size={18} />
        </button>
        {github ? (
          <div className="mx-auto flex h-8 w-full max-w-xl items-center justify-center gap-1.5 rounded-full bg-side text-[13px] shadow-[inset_0_0_0_.5px_var(--rim)]">
            <Lock size={12} className="text-dim" /> github.com/{profile.githubUser}
          </div>
        ) : (
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            aria-label="Search or enter website name"
            placeholder="Search or enter website name"
            className="mx-auto h-8 w-full max-w-xl rounded-full bg-side px-3 shadow-[inset_0_0_0_.5px_var(--rim)] text-center text-[13px] placeholder:text-dim"
          />
        )}
        <a href={github ? profile.github : 'https://www.google.com'} target="_blank" rel="noreferrer" aria-label="Open in a new browser tab" className={iconBtn}>
          <ArrowUpRight size={18} />
        </a>
      </form>
      <div className={`relative min-h-0 flex-1 ${github ? 'bg-win' : ''}`}>
        {!github && (
          <>
            <Wallpaper id={wallpaper} thumb className="absolute inset-0 size-full" />
            <span className="absolute inset-0 bg-black/20 backdrop-blur-xl" />
          </>
        )}
        <div className="scroll-thin absolute inset-0 overflow-y-auto">
        <div className="mx-auto max-w-3xl p-6 @2xl:pt-10">
          {github ? (
            <>
              <h2 className="text-3xl font-bold tracking-tight">{profile.name}</h2>
              <p className="mb-5 text-dim">{profile.githubUser}, {profile.location}</p>
              {activity && activity !== 'error' && (
                <div className="mb-5 rounded-2xl bg-card p-4">
                  <p className="mb-3 font-semibold">{activity.total.toLocaleString('en-US')} contributions in the last year</p>
                  <Heatmap days={activity.days} weeks={53} className="hidden w-full @xl:block" />
                  <Heatmap days={activity.days} weeks={22} className="w-full @xl:hidden" />
                </div>
              )}
              <RepoList />
            </>
          ) : (
            <>
              <h2 className="on-wall mb-3 text-xl font-bold tracking-tight text-white">Favourites</h2>
              <div className="grid grid-cols-3 gap-2 @md:grid-cols-4 @2xl:grid-cols-6">
                <button onClick={() => setRoute('safari', 'github')} className={tile}>
                  <span className="grid size-16 place-items-center rounded-2xl bg-[#1f2328] text-xl font-bold text-white">git</span>
                  GitHub
                </button>
                {favourites.map((f) => (
                  <a key={f.label} href={f.url} target="_blank" rel="noreferrer" className={tile}>
                    {'icon' in f && f.icon ? (
                      <AppIcon id={f.icon} className="size-16" />
                    ) : (
                      <span style={{ background: f.color }} className="grid size-16 place-items-center rounded-2xl text-2xl font-bold text-white">{f.mark}</span>
                    )}
                    {f.label}
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
        </div>
      </div>
    </div>
  )
}
