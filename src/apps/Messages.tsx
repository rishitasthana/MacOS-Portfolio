import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Avatar from '../components/Avatar'
import { play } from '../sound'
import { SideItem, Split } from './Shell'
import { certificates, education, experience, profile, projects, skills } from '../data/portfolio'

const list = (items: string[]) => `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`

const topics: { ask: string; match: RegExp; answer: string }[] = [
  {
    ask: 'What have you built?',
    match: /project|built|build|portfolio|github/i,
    answer: `${projects.map((p) => `${p.name}: ${p.tagline}`).join('. ')}. Open the App Store here for the details.`,
  },
  {
    ask: 'What’s your stack?',
    match: /stack|skill|tech|language|react|java|python|front|back/i,
    answer: `Mostly ${list(skills[1].items.slice(0, 3))} on the front end, and ${list(skills[2].items.slice(0, 3))} on the back end. Languages: ${list(skills[0].items)}.`,
  },
  {
    ask: 'Are you available?',
    match: /availab|intern|hire|hiring|job|role|work with/i,
    answer: `Yes, I’m looking for a technology internship. The best way to reach me is ${profile.email}.`,
  },
  {
    ask: 'Where do you study?',
    match: /study|college|universit|school|degree|education|cgpa|gpa/i,
    answer: `${education[0].school}. ${education[0].detail}, ${education[0].period}. ${education[0].score}.`,
  },
  {
    ask: 'Any experience?',
    match: /experience|worked|company|htb|hackthebox|codealpha/i,
    answer: experience.map((e) => `${e.role} at ${e.org}, ${e.period}`).join('. ') + '.',
  },
  {
    ask: 'Certifications?',
    match: /certif|aws|cloud|hackathon/i,
    answer: `${list(certificates.map((c) => c.name))}.`,
  },
]

const reply = (text: string) => {
  const project = projects.find((p) => text.toLowerCase().includes(p.name.toLowerCase()))
  if (project) return project.about
  const topic = topics.find((t) => t.match.test(text))
  if (topic) return topic.answer
  if (/^(hi|hey|hello|yo|namaste)\b/i.test(text)) return 'Hey! Ask me about my projects, skills or availability.'
  return `I only have quick replies here. Email ${profile.email} and I’ll answer properly.`
}

interface Msg { mine: boolean; text: string }

export default function Messages() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { mine: false, text: `Hi, it’s ${profile.firstName}. These are quick automatic replies. What would you like to know?` },
  ])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => void end.current?.scrollIntoView({ block: 'nearest' }), [msgs, typing])

  const send = (text: string) => {
    if (!text.trim()) return
    setDraft('')
    setMsgs((m) => [...m, { mine: true, text }])
    setTyping(true)
    play('sent')
    setTimeout(() => {
      setTyping(false)
      play('received')
      setMsgs((m) => [...m, { mine: false, text: reply(text) }])
    }, 900)
  }

  return (
    <Split
      show="main"
      sidebar={
        <SideItem active onClick={() => undefined} icon={<Avatar className="size-10" />} detail={typing ? 'Typing…' : msgs.at(-1)?.text}>{profile.name}</SideItem>
      }
    >
      <div className="flex shrink-0 flex-col items-center border-b border-line py-2 select-none">
        <Avatar className="size-10" />
        <p className="mt-1 text-xs font-semibold">{profile.firstName}</p>
      </div>
      <div role="log" className="scroll-thin flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4">
        {msgs.map((m, i) => (
          <p
            key={i}
            className={`max-w-[78%] rounded-[18px] px-3.5 py-2 text-[15px] leading-snug wrap-anywhere [animation:pop-in_.2s_ease-out] ${m.mine ? 'self-end rounded-br-md bg-linear-to-b from-[#1f8bff] to-[#0b6cf0] text-white' : 'self-start rounded-bl-md bg-card'}`}
          >
            {m.text}
          </p>
        ))}
        {typing && (
          <p aria-label="Typing" className="flex gap-1 self-start rounded-[18px] rounded-bl-md bg-card px-4 py-3.5">
            {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-dim" style={{ animation: `typing 1.1s ${i * 0.16}s infinite` }} />)}
          </p>
        )}
        <div ref={end} />
      </div>
      <div className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {topics.map((t) => (
          <button key={t.ask} onClick={() => send(t.ask)} className="shrink-0 rounded-full border border-line px-3 py-1.5 text-[13px] text-link hover:bg-hover">
            {t.ask}
          </button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(draft) }} className="flex shrink-0 gap-2 p-3">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Message" placeholder="Message" className="h-10 min-w-0 flex-1 rounded-full border border-line bg-transparent px-4 text-base placeholder:text-dim" />
        <button aria-label="Send" disabled={!draft.trim()} className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-white disabled:opacity-40"><ArrowUp size={19} /></button>
      </form>
    </Split>
  )
}
