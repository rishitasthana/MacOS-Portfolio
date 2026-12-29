import { useEffect, useRef } from 'react'
import { ArrowUpRight, ChevronLeft, Compass, Github } from 'lucide-react'
import AppIcon from '../components/AppIcon'
import { projects, type Project } from '../data/portfolio'
import { useRoute, useWindowStore } from '../Store/windowStore'
import { HERO } from '../data/hero'
import { mediaFor } from '../data/media'
import MediaGallery from './MediaGallery'
import ProjectArt from './ProjectArt'
import RepoList from './RepoList'
import { SideItem, Split } from './Shell'

export default function AppStore() {
  const route = useRoute('appstore')
  const setRoute = useWindowStore((s) => s.setRoute)
  const scroller = useRef<HTMLDivElement>(null)
  const project = projects.find((p) => p.id === route)
  const open = (id?: string) => setRoute('appstore', id)

  useEffect(() => void scroller.current?.scrollTo(0, 0), [route])

  return (
    <Split
      show="main"
      sidebar={
        <>
          <SideItem active={!route} onClick={() => open()} icon={<Compass size={18} />}>Discover</SideItem>
          <p className="mt-4 mb-1 px-2.5 text-xs font-semibold text-dim">Projects</p>
          {projects.map((p) => (
            <SideItem key={p.id} active={route === p.id} onClick={() => open(p.id)} icon={<AppIcon id={p.id} className="size-6" />}>{p.name}</SideItem>
          ))}
          <p className="mt-4 mb-1 px-2.5 text-xs font-semibold text-dim">More</p>
          <SideItem active={route === 'github'} onClick={() => open('github')} icon={<Github size={18} />}>All repositories</SideItem>
        </>
      }
    >
      <div ref={scroller} className="scroll-thin min-h-0 flex-1 overflow-y-auto">
        {project ? <Detail project={project} back={() => open()} /> : route === 'github' ? <Repos /> : <Discover open={open} />}
      </div>
    </Split>
  )
}

const Repos = () => (
  <div className="p-6 @xl:px-8 @xl:pt-10 @max-xl:pt-14 phone:pt-5">
    <h2 className="mb-4 text-3xl font-bold tracking-tight">All repositories</h2>
    <RepoList />
  </div>
)

function Discover({ open }: { open: (id: string) => void }) {
  const [lead, ...rest] = projects
  return (
    <div className="p-5 @xl:px-8 @xl:pt-10 @max-xl:pt-14 phone:pt-5">
      <h2 className="mb-4 text-3xl font-bold tracking-tight">Discover</h2>
      <button
        onClick={() => open(lead.id)}
        style={{ background: HERO[lead.id] }}
        className="group grid w-full items-center gap-3 overflow-hidden rounded-3xl p-6 text-white shadow-lg @3xl:grid-cols-[1fr_1.1fr] @3xl:p-8"
      >
        <span>
          <AppIcon id={lead.id} className="mb-4 size-16 drop-shadow-xl" />
          <span className="block text-4xl font-bold tracking-tight">{lead.name}</span>
          <span className="mt-2 block text-base leading-snug text-pretty">{lead.tagline}. Transcripts, speakers, chapters and answers, on your own machine.</span>
          <span className="mt-5 inline-block rounded-full bg-white px-5 py-2 font-semibold text-slate-900">View project</span>
        </span>
        <ProjectArt id={lead.id} className="w-full drop-shadow-2xl transition-transform duration-500 group-hover:scale-103" />
      </button>

      <div className="mt-5 grid gap-5 @2xl:grid-cols-3">
        {rest.map((p) => (
          <button key={p.id} onClick={() => open(p.id)} className="group">
            <span style={{ background: HERO[p.id] }} className="block overflow-hidden rounded-2xl p-3 shadow-md">
              <ProjectArt id={p.id} className="w-full transition-transform duration-500 group-hover:scale-104" />
            </span>
            <span className="mt-3 flex items-center gap-3">
              <AppIcon id={p.id} className="size-11 shrink-0" />
              <span className="min-w-0">
                <span className="block font-semibold">{p.name}</span>
                <span className="block text-[13px] leading-snug text-dim">{p.tagline}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      <h2 className="mt-9 mb-3 text-xl font-bold tracking-tight">Latest on GitHub</h2>
      <RepoList limit={4} />
    </div>
  )
}

const head = 'mt-8 text-lg font-bold tracking-tight'
const prose = 'mt-2 max-w-[68ch] text-base leading-relaxed text-pretty'

function Detail({ project: p, back }: { project: Project; back: () => void }) {
  return (
    <article>
      <header style={{ background: HERO[p.id] }} className="px-6 pt-4 pb-6 text-white @xl:px-8">
        <button onClick={back} className="-ml-2 flex h-8 items-center gap-0.5 rounded-lg pr-2 hover:bg-white/15 @max-xl:ml-20 phone:-ml-2">
          <ChevronLeft size={19} /> Discover
        </button>
        <div className="mt-3 grid items-center gap-5 @3xl:grid-cols-[1fr_1.05fr]">
          <div>
            <AppIcon id={p.id} className="size-20 drop-shadow-xl" />
            <h2 className="mt-4 text-4xl font-bold tracking-tight">{p.name}</h2>
            <p className="mt-1.5 text-base">{p.tagline}</p>
            <a href={p.repo} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 font-semibold text-slate-900 hover:bg-white/90">
              View on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
          <ProjectArt id={p.id} className="w-full drop-shadow-2xl" />
        </div>
      </header>
      <div className="px-6 py-6 @xl:px-8">
        <dl className="grid divide-line border-b border-line pb-6 @lg:grid-cols-3 @lg:divide-x">
          {p.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end py-2 @lg:items-center @lg:px-4 @lg:text-center">
              <dt className="text-[13px] leading-snug text-dim">{f.label}</dt>
              <dd className="text-2xl font-bold tracking-tight">{f.value}</dd>
            </div>
          ))}
        </dl>
        <MediaGallery items={mediaFor(p.id)} name={p.name} />
        <p className="mt-6 max-w-[68ch] text-base leading-relaxed text-pretty">{p.about}</p>
        {p.team && <p className="mt-3 text-dim">{p.team}</p>}

        <h3 className={head}>The problem</h3>
        <p className={prose}>{p.caseStudy.problem}</p>

        <h3 className={head}>What was built</h3>
        <dl className="mt-3 grid grid-cols-1 gap-x-10 gap-y-5 @2xl:grid-cols-2">
          {p.features.map((f) => (
            <div key={f.title}>
              <dt className="font-semibold">{f.title}</dt>
              <dd className="mt-1 leading-relaxed text-dim">{f.text}</dd>
            </div>
          ))}
        </dl>

        {p.caseStudy.hardest && (
          <div style={{ background: HERO[p.id] }} className="mt-8 rounded-3xl p-6 text-white @xl:p-7">
            <p className="font-semibold">The hardest part</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-balance">{p.caseStudy.hardest.title}</h3>
            <p className="mt-2 max-w-[64ch] text-base leading-relaxed text-pretty">{p.caseStudy.hardest.text}</p>
          </div>
        )}

        <h3 className={head}>The result</h3>
        <p className={prose}>{p.caseStudy.result}</p>
        {p.caseStudy.limits && <p className="mt-2 max-w-[68ch] leading-relaxed text-dim">{p.caseStudy.limits}</p>}

        <h3 className="mt-8 mb-2.5 font-semibold">Built with</h3>
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((s) => <li key={s} className="rounded-full bg-card px-3 py-1 text-[13px] font-medium">{s}</li>)}
        </ul>
      </div>
    </article>
  )
}
