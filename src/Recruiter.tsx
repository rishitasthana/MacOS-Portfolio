import { useEffect } from 'react'
import { ArrowUpRight, Download, Github, Linkedin, Mail, Monitor } from 'lucide-react'
import Avatar from './components/Avatar'
import ProjectArt from './apps/ProjectArt'
import { mediaFor } from './data/media'
import { HERO } from './data/hero'
import { certificates, education, experience, profile, projects, skills } from './data/portfolio'
import { useDesktopStore } from './Store/useDesktopStore'
import { useWindowStore } from './Store/windowStore'

/** Everything a recruiter needs on one plain page */
export default function Recruiter() {
  const setLocked = useDesktopStore((s) => s.setLocked)
  const finishBoot = useDesktopStore((s) => s.finishBoot)
  const openApp = useWindowStore((s) => s.openApp)

  useEffect(() => {
    document.title = `${profile.name}, ${profile.role}`
  }, [])

  // Straight to the desktop, without the startup and lock screens
  const toDesktop = (project?: string) => {
    finishBoot()
    setLocked(false)
    if (project) openApp('appstore', project)
    window.location.hash = ''
  }

  const link = 'inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 font-semibold hover:bg-hover'
  const h2 = 'mb-4 text-2xl font-bold tracking-tight'

  return (
    <div className="scroll-thin h-full overflow-y-auto bg-win [print-color-adjust:exact] print:h-auto print:overflow-visible">
      <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-12 print:p-0">
        <button onClick={() => toDesktop()} className="mb-8 inline-flex items-center gap-2 font-medium text-link hover:underline print:hidden">
          <Monitor size={17} /> Explore the full desktop
        </button>

        <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar className="size-28" />
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
            <p className="mt-1.5 text-lg text-dim">{profile.role}, {profile.location}</p>
            <p className="mt-1 text-lg font-semibold text-link">{profile.status}</p>
          </div>
        </header>

        <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-pretty">{profile.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-semibold text-white print:hidden"><Download size={17} /> Download resume</a>
          <a href={`mailto:${profile.email}`} className={link}><Mail size={17} /> {profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={link}><Github size={17} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}><Linkedin size={17} /> LinkedIn</a>
        </div>

        <section className="mt-12">
          <h2 className={h2}>Projects</h2>
          <div className="space-y-9">
            {projects.map((p) => {
              const shot = mediaFor(p.id).find((m) => !m.video)
              return (
                <article key={p.id} className="grid break-inside-avoid gap-5 sm:grid-cols-[260px_1fr] print:block">
                  <div style={{ background: HERO[p.id] }} className="h-fit overflow-hidden rounded-2xl p-3 print:hidden">
                    {shot ? <img src={shot.src} alt={`${p.name}: ${shot.caption}`} className="w-full rounded-lg" /> : <ProjectArt id={p.id} className="w-full" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{p.name}</h3>
                    <p className="text-dim">{p.tagline}{p.team && `. ${p.team}`}</p>
                    <p className="mt-2 text-[15px] leading-relaxed"><strong className="font-semibold">Problem: </strong>{p.caseStudy.problem}</p>
                    <p className="mt-2 text-[15px] leading-relaxed"><strong className="font-semibold">Result: </strong>{p.caseStudy.result}</p>
                    <p className="mt-2 text-[13px] text-dim">{p.stack.join(', ')}</p>
                    <p className="mt-2 flex gap-5 font-semibold text-link">
                      <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">Code <ArrowUpRight size={15} /></a>
                      <button onClick={() => toDesktop(p.id)} className="hover:underline print:hidden">Read the case study</button>
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <div className="mt-12 grid gap-12 sm:grid-cols-2">
          <section>
            <h2 className={h2}>Experience</h2>
            {experience.map((e) => (
              <div key={e.org} className="mb-5">
                <h3 className="font-semibold">{e.role}, {e.org}</h3>
                <p className="text-dim">{e.period}</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </section>
          <section>
            <h2 className={h2}>Skills</h2>
            <dl className="space-y-3">
              {skills.map((s) => (
                <div key={s.group}><dt className="font-semibold">{s.group}</dt><dd className="text-dim">{s.items.join(', ')}</dd></div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className={h2}>Education</h2>
            <h3 className="font-semibold">{education[0].school}</h3>
            <p>{education[0].detail}</p>
            <p className="text-dim">{education[0].period}, {education[0].score}</p>
          </section>
          <section>
            <h2 className={h2}>Certificates</h2>
            <ul className="space-y-1.5">
              {certificates.map((c) => <li key={c.name}><a href={c.url} target="_blank" rel="noreferrer" className="font-semibold text-link hover:underline">{c.name}</a></li>)}
            </ul>
          </section>
        </div>
      </main>
    </div>
  )
}
