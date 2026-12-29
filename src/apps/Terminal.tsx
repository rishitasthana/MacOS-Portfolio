import { useCallback, useEffect, useRef, useState } from 'react'
import TerminalFx from './TerminalFx'
import { APPS } from '../data/apps'
import { certificates, education, experience, profile, projects, skills } from '../data/portfolio'
import { useDesktopStore } from '../Store/useDesktopStore'
import { useWindowStore } from '../Store/windowStore'

const HELP = `about        who I am
projects     what I've built
skills       languages, frameworks and tools
experience   where I've worked
education    where I've studied
certs        certificates
contact      how to reach me
open <name>  open an app or project, e.g. open echotag
theme        switch between light and dark
clear        clear the screen

Tab completes a command. Some commands aren't on this list.`

const LOGO = `██████╗  █████╗
██╔══██╗██╔══██╗
██████╔╝███████║
██╔══██╗██╔══██║
██║  ██║██║  ██║
╚═╝  ╚═╝╚═╝  ╚═╝`

const FACTS: [string, string][] = [
  ['name', profile.name],
  ['role', profile.role],
  ['based', profile.location],
  ['stack', 'React, TypeScript, FastAPI, Java'],
  ['cloud', 'AWS, Azure'],
  ['status', profile.status],
]

const pad = (rows: [string, string][]) => {
  const w = Math.max(...rows.map(([a]) => a.length)) + 2
  return rows.map(([a, b]) => a.padEnd(w) + b).join('\n')
}

const COMMANDS = ['help', 'about', 'projects', 'skills', 'experience', 'education', 'certs', 'contact', 'resume', 'open', 'theme', 'clear', 'date', 'echo', 'whoami', 'history']

const cow = (text: string) => {
  const say = text || 'Hire Rishit. Moo.'
  const bar = '-'.repeat(say.length + 2)
  return ` ${bar}\n< ${say} >\n ${bar}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`
}

const COFFEE = `    ( (
     ) )
  ........
  |      |]
  \\      /
   \`----'

Refilled. Back to coding.`

function complete(line: string) {
  const [cmd, ...rest] = line.trimStart().split(' ')
  if (!rest.length) return COMMANDS.find((c) => c.startsWith(cmd) && cmd) ?? line
  if (cmd !== 'open') return line
  const part = rest.join(' ').toLowerCase()
  const name = [...projects.map((p) => p.name), ...APPS.map((a) => a.label)].find((n) => n.toLowerCase().startsWith(part))
  return name ? `open ${name}` : line
}

function run(line: string): string {
  const [cmd, ...args] = line.trim().split(/\s+/)
  const arg = args.join(' ').toLowerCase()
  const { openApp } = useWindowStore.getState()
  switch (cmd.toLowerCase()) {
    case 'help': return HELP
    case 'whoami':
    case 'about': return `${profile.name}, ${profile.role}\n${profile.summary}\n${profile.status}.`
    case 'ls':
    case 'projects': return pad(projects.map((p) => [p.name, p.tagline])) + '\n\nopen <name> for the details'
    case 'skills': return pad(skills.map((s) => [s.group, s.items.join(', ')]))
    case 'experience': return experience.map((e) => `${e.role}, ${e.org} (${e.period})\n${e.points.map((p) => `  - ${p}`).join('\n')}`).join('\n\n')
    case 'education': return education.map((e) => `${e.school}\n  ${e.detail}, ${e.period}, ${e.score}`).join('\n')
    case 'certs': return certificates.map((c) => c.name).join('\n')
    case 'contact': return pad([['Email', profile.email], ['GitHub', profile.github], ['LinkedIn', profile.linkedin]])
    case 'resume': openApp('resume'); return 'Opening resume'
    case 'open': {
      if (!arg) return 'Usage: open <app or project>'
      const project = projects.find((p) => p.id === arg || p.name.toLowerCase() === arg)
      if (project) { openApp('appstore', project.id); return `Opening ${project.name}` }
      const app = APPS.find((a) => a.id === arg || a.label.toLowerCase() === arg)
      if (app) { openApp(app.id); return `Opening ${app.label}` }
      return `open: no app or project called "${arg}"`
    }
    case 'theme': {
      const s = useDesktopStore.getState()
      const next = s.theme === 'dark' ? 'light' : 'dark'
      s.setTheme(next)
      return `Switched to ${next} mode`
    }
    case 'neofetch': return `${LOGO}\n\n${pad(FACTS)}`
    case 'cowsay': return cow(args.join(' ').slice(0, 60))
    case 'coffee': return COFFEE
    case 'vim':
    case 'vi':
    case 'nano':
    case 'emacs': return `You opened ${cmd} and got out again. That puts you ahead of most people.`
    case 'rm': return arg.includes('-rf') ? 'Nice try. This portfolio is read-only.' : 'rm: permission denied'
    case 'snake':
    case 'minesweeper': openApp('games', cmd.toLowerCase()); return `Starting ${cmd.toLowerCase()}`
    case 'games': openApp('games'); return 'Opening Games'
    case 'recruiter': window.location.hash = 'recruiter'; return ''
    case 'reboot':
    case 'restart': useDesktopStore.getState().restart(); return 'Restarting'
    case 'exit': useWindowStore.getState().closeWindow('terminal'); return ''
    case 'git': return arg === 'blame' ? 'It was the previous developer. It is always the previous developer.' : profile.github
    case 'hello':
    case 'hi': return 'Hello! Type help to look around.'
    case 'date': return new Date().toString()
    case 'echo': return args.join(' ')
    case 'pwd': return `/Users/${profile.firstName.toLowerCase()}`
    case 'sudo':
      if (arg.startsWith('hire')) { openApp('mail'); return 'Permission granted. Opening Mail.' }
      return `${profile.firstName.toLowerCase()} is not in the sudoers file. Try: sudo hire ${profile.firstName.toLowerCase()}`
    default: return `command not found: ${cmd}. Type help for the list.`
  }
}

const Prompt = () => (
  <span className="shrink-0"><span className="text-[#7ee0a1]">guest@{profile.firstName.toLowerCase()}</span> <span className="text-[#8ab8ff]">~</span> %</span>
)

export default function Terminal() {
  const [log, setLog] = useState<{ cmd?: string; out: string }[]>([])
  const [line, setLine] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(0)
  const [fx, setFx] = useState<'matrix' | 'sl' | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => input.current?.focus({ preventScroll: true }), [])
  useEffect(() => void end.current?.scrollIntoView({ block: 'nearest' }), [log])

  const endFx = useCallback(() => {
    setFx(null)
    input.current?.focus({ preventScroll: true })
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = line.trim()
    setLine('')
    if (!cmd) return setLog((l) => [...l, { cmd: '', out: '' }])
    setHistory((h) => [...h, cmd])
    setCursor(history.length + 1)
    if (cmd === 'clear') return setLog([])
    if (cmd === 'matrix' || cmd === 'sl') setFx(cmd)
    const out =
      cmd === 'matrix' ? 'Wake up, recruiter.'
      : cmd === 'sl' ? 'You meant ls. Enjoy the train.'
      : cmd === 'history' ? [...history, cmd].map((h, i) => `${String(i + 1).padStart(3)}  ${h}`).join('\n')
      : run(cmd)
    setLog((l) => [...l, { cmd, out }])
  }

  const recall = (step: number) => {
    const next = Math.max(0, Math.min(history.length, cursor + step))
    setCursor(next)
    setLine(history[next] ?? '')
  }

  return (
    <div className="relative h-full bg-[#0e0d1a]/70 pt-11 phone:bg-[#0e0d1a] phone:pt-0">
    <div
      className="scroll-thin h-full overflow-y-auto p-4 pt-2 font-mono phone:pt-4 text-[13px] leading-relaxed text-[#eceef5]"
      onClick={() => !window.getSelection()?.toString() && input.current?.focus()}
    >
      <div className="mb-4 flex flex-wrap items-center gap-x-7 gap-y-3">
        <pre aria-hidden="true" className="bg-linear-to-br from-[#ffb36b] via-[#ff6fa8] to-[#8f7bff] bg-clip-text font-mono text-[13px] leading-[1.15] font-bold text-transparent">{LOGO}</pre>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3">
          {FACTS.map(([k, v]) => [<dt key={k} className="font-semibold text-[#ff8fc4]">{k}</dt>, <dd key={v}>{v}</dd>])}
        </dl>
      </div>
      <p className="mb-2">Type <span className="text-[#7ee0a1]">help</span> to see what you can do.</p>
      <div role="log">
        {log.map((l, i) => (
          <div key={i}>
            {l.cmd !== undefined && <div className="flex gap-2"><Prompt /> <span className="wrap-anywhere">{l.cmd}</span></div>}
            {l.out && <pre className="mb-2 font-mono wrap-anywhere whitespace-pre-wrap">{l.out}</pre>}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2">
        <Prompt />
        <input
          ref={input}
          value={line}
          onChange={(e) => setLine(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Tab' && !e.shiftKey && line) { e.preventDefault(); setLine(complete(line)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); recall(-1) }
            if (e.key === 'ArrowDown') { e.preventDefault(); recall(1) }
          }}
          aria-label="Command"
          autoCapitalize="off"
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent caret-[#7ee0a1] outline-none max-sm:text-base"
        />
      </form>
      <div ref={end} />
    </div>
    {fx && <TerminalFx kind={fx} done={endFx} />}
    </div>
  )
}
