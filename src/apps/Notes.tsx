import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { certificates, education, experience, skills } from '../data/portfolio'
import { Bar, SideItem, Split } from './Shell'
import { useRoute, useWindowStore } from '../Store/windowStore'

const notes: { id: string; title: string; preview: string; body: () => ReactNode }[] = [
  {
    id: 'skills',
    title: 'Skills',
    preview: 'React, TypeScript, Java, FastAPI',
    body: () => (
      <dl className="space-y-5">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="font-semibold">{s.group}</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {s.items.map((i) => <span key={i} className="rounded-full bg-card px-3 py-1 text-[13px] font-medium">{i}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: 'experience',
    title: 'Experience',
    preview: 'HackTheBox Club, CodeAlpha',
    body: () => (
      <div className="space-y-7">
        {experience.map((e) => (
          <section key={e.org}>
            <h3 className="text-base font-semibold">{e.role}</h3>
            <p className="text-dim">{e.org}, {e.period}</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </section>
        ))}
      </div>
    ),
  },
  {
    id: 'education',
    title: 'Education',
    preview: 'B.Tech CSE at SRM IST',
    body: () => (
      <div className="space-y-5">
        {education.map((e) => (
          <section key={e.school}>
            <h3 className="text-base font-semibold">{e.school}</h3>
            <p>{e.detail}</p>
            <p className="text-dim">{e.period}, {e.score}</p>
          </section>
        ))}
      </div>
    ),
  },
  {
    id: 'certificates',
    title: 'Certificates',
    preview: 'AWS, Guidewire, BNY Mellon',
    body: () => (
      <ul className="space-y-4">
        {certificates.map((c) => (
          <li key={c.name}>
            <a href={c.url} target="_blank" rel="noreferrer" className="text-base font-semibold text-link hover:underline">{c.name}</a>
            <p className="text-dim">{c.note}</p>
          </li>
        ))}
      </ul>
    ),
  },
]

export default function Notes() {
  const route = useRoute('notes')
  const setRoute = useWindowStore((s) => s.setRoute)
  const note = notes.find((n) => n.id === route) ?? notes[0]
  // On narrow screens the list and the note take turns; no route means the list
  const reading = !!route

  return (
    <Split
      show={reading ? 'main' : 'sidebar'}
      width="@xl:w-60"
      sidebar={notes.map((n) => (
        <SideItem key={n.id} active={n.id === note.id} onClick={() => setRoute('notes', n.id)} detail={n.preview}>{n.title}</SideItem>
      ))}
    >
      <Bar
        inset="narrow"
        left={
          <button onClick={() => setRoute('notes', undefined)} className="flex h-9 items-center gap-0.5 rounded-lg pr-2 text-link hover:bg-hover @xl:hidden">
            <ChevronLeft size={19} /> All notes
          </button>
        }
      />
      <article className="scroll-thin min-h-0 flex-1 overflow-y-auto">
        <div className="max-w-[68ch] px-6 pb-8 @xl:px-10">
          <h2 className="mb-5 text-3xl font-bold tracking-tight">{note.title}</h2>
          {note.body()}
        </div>
      </article>
    </Split>
  )
}
