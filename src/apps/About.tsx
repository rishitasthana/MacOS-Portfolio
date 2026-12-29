import { Award, FileText, ScrollText, FolderOpen, GraduationCap, Mail } from 'lucide-react'
import Avatar from '../components/Avatar'
import AppIcon from '../components/AppIcon'
import Wallpaper from '../components/Wallpaper'
import { certificates, education, experience, profile, projects, skills } from '../data/portfolio'
import { useDesktopStore } from '../Store/useDesktopStore'
import { useWindowStore } from '../Store/windowStore'

export default function About() {
  const openApp = useWindowStore((s) => s.openApp)
  const wallpaper = useDesktopStore((s) => s.wallpaper)
  const cta = 'flex items-center gap-2 rounded-full px-4 py-2 font-semibold'
  const [school] = education
  return (
    <div className="scroll-thin h-full overflow-y-auto bg-win">
      <div className="relative h-36">
        <Wallpaper id={wallpaper} thumb className="absolute inset-0 size-full" />
        <span className="absolute inset-0 bg-linear-to-b from-black/25 to-transparent" />
      </div>
      <div className="px-6 pb-7 @xl:px-9">
        <Avatar className="relative -mt-14 size-28 shadow-lg ring-4 ring-win" />
        <h2 className="mt-3 text-4xl font-bold tracking-tight">{profile.name}</h2>
        <p className="mt-1 text-lg text-dim">{profile.role} in {profile.location}</p>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty">{profile.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button className={`${cta} bg-accent text-white`} onClick={() => openApp('appstore')}><FolderOpen size={17} /> See my projects</button>
          <button className={`${cta} bg-card`} onClick={() => openApp('resume')}><FileText size={17} /> Resume</button>
          <button className={`${cta} bg-card`} onClick={() => openApp('mail')}><Mail size={17} /> Email me</button>
          <a className={`${cta} bg-card`} href="#recruiter"><ScrollText size={17} /> Recruiter view</a>
        </div>

        <div className="mt-7 grid gap-3 @lg:grid-cols-2">
          <button onClick={() => openApp('notes', 'education')} className="flex items-center gap-3.5 rounded-2xl bg-card p-4 hover:bg-hover">
            <GraduationCap size={26} className="shrink-0 text-link" />
            <span><span className="block font-semibold">B.Tech CSE at SRM IST</span><span className="block text-[13px] text-dim">{school.score}, {school.period}</span></span>
          </button>
          <button onClick={() => openApp('notes', 'certificates')} className="flex items-center gap-3.5 rounded-2xl bg-card p-4 hover:bg-hover">
            <Award size={26} className="shrink-0 text-link" />
            <span><span className="block font-semibold">{certificates[0].name}</span><span className="block text-[13px] text-dim">and {certificates.length - 1} more certificates</span></span>
          </button>
        </div>

        <h3 className="mt-7 mb-3 text-lg font-bold tracking-tight">Projects</h3>
        <div className="grid grid-cols-4 gap-2">
          {projects.map((p) => (
            <button key={p.id} onClick={() => openApp('appstore', p.id)} className="flex flex-col items-center gap-2 rounded-2xl p-2 text-[13px] font-medium hover:bg-hover">
              <AppIcon id={p.id} className="size-16 @max-md:size-14" /> {p.name}
            </button>
          ))}
        </div>

        <h3 className="mt-6 mb-3 text-lg font-bold tracking-tight">Experience</h3>
        {experience.map((e) => (
          <div key={e.org} className="flex flex-wrap justify-between gap-x-4 border-t border-line py-2.5">
            <span><span className="font-semibold">{e.role}</span>, {e.org}</span>
            <span className="text-dim">{e.period}</span>
          </div>
        ))}

        <h3 className="mt-5 mb-3 text-lg font-bold tracking-tight">Skills</h3>
        <ul className="flex flex-wrap gap-2">
          {skills.slice(0, 5).flatMap((s) => s.items).map((s) => <li key={s} className="rounded-full bg-card px-3 py-1 text-[13px] font-medium">{s}</li>)}
        </ul>
      </div>
    </div>
  )
}
