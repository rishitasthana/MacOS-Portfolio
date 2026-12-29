import { FileText, Mail, MessageCircle } from 'lucide-react'
import Avatar from '../components/Avatar'
import Wallpaper from '../components/Wallpaper'
import { useDesktopStore } from '../Store/useDesktopStore'
import { profile } from '../data/portfolio'
import { useWindowStore } from '../Store/windowStore'

export default function Contacts() {
  const openApp = useWindowStore((s) => s.openApp)
  const wallpaper = useDesktopStore((s) => s.wallpaper)
  const actions = [
    { label: 'Mail', icon: Mail, app: 'mail' },
    { label: 'Message', icon: MessageCircle, app: 'messages' },
    { label: 'Resume', icon: FileText, app: 'resume' },
  ]
  const rows = [
    { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
    { label: 'GitHub', text: profile.githubUser, href: profile.github },
    { label: 'LinkedIn', text: profile.name, href: profile.linkedin },
  ]
  return (
    <div className="scroll-thin h-full overflow-y-auto bg-win pb-5">
      <div className="relative flex flex-col items-center px-5 pt-12 pb-5 text-center text-white phone:pt-8">
        <Wallpaper id={wallpaper} thumb className="absolute inset-0 size-full" />
        <span className="absolute inset-0 bg-black/25 backdrop-blur-md" />
        <Avatar className="relative size-28 shadow-xl ring-2 ring-white/60" />
        <h2 className="on-wall relative mt-3 text-3xl font-bold tracking-tight">{profile.name}</h2>
        <p className="on-wall relative font-medium">{profile.role}</p>
      </div>
      <div className="px-5">
      <div className="mx-auto mt-5 grid max-w-sm grid-cols-3 gap-2">
        {actions.map(({ label, icon: Icon, app }) => (
          <button key={app} onClick={() => openApp(app)} className="flex flex-col items-center gap-1 rounded-2xl bg-card py-2.5 text-[13px] font-medium text-link hover:bg-hover">
            <Icon size={19} /> {label}
          </button>
        ))}
      </div>
      <dl className="mx-auto mt-5 max-w-sm">
        {rows.map((r) => (
          <div key={r.label} className="border-b border-line py-2.5">
            <dt className="text-[13px] text-dim">{r.label}</dt>
            <dd><a href={r.href} target="_blank" rel="noreferrer" className="text-link hover:underline">{r.text}</a></dd>
          </div>
        ))}
        <div className="py-2.5">
          <dt className="text-[13px] text-dim">Location</dt>
          <dd><button onClick={() => openApp('maps')} className="text-link hover:underline">{profile.location}</button></dd>
        </div>
      </dl>
      </div>
    </div>
  )
}
