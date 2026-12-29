import { useEffect, useRef, useState } from 'react'
import { Bomb, Flag, Pause, Play, RotateCcw } from 'lucide-react'
import { Bar } from './Shell'
import { play } from '../sound'
import { useRoute, useWindowStore } from '../Store/windowStore'

const best = {
  read: (key: string) => {
    try {
      return Number(localStorage.getItem(`best-${key}`)) || 0
    } catch {
      return 0
    }
  },
  save: (key: string, value: number) => {
    try {
      localStorage.setItem(`best-${key}`, String(value))
    } catch {
      // Private windows can refuse storage. The game still works.
    }
  },
}

export default function Games() {
  const mines = useRoute('games') === 'minesweeper'
  const setRoute = useWindowStore((s) => s.setRoute)
  const tab = (on: boolean) => `rounded-full px-3.5 py-1 font-medium ${on ? 'bg-win shadow-sm' : 'text-dim'}`
  return (
    <div className="flex h-full flex-col">
      <Bar>
        <div className="mx-auto flex rounded-full bg-hover p-0.5 pr-0.5">
          <button aria-pressed={!mines} className={tab(!mines)} onClick={() => setRoute('games', 'snake')}>Snake</button>
          <button aria-pressed={mines} className={tab(mines)} onClick={() => setRoute('games', 'minesweeper')}>Minesweeper</button>
        </div>
      </Bar>
      <div className="min-h-0 flex-1 border-t border-line bg-win">{mines ? <Minesweeper /> : <Snake />}</div>
    </div>
  )
}

const pill = 'inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-semibold'

/* ---------------------------------- Snake --------------------------------- */

const SIZE = 17
type Cell = [number, number]
interface Run { snake: Cell[]; food: Cell; status: 'ready' | 'playing' | 'paused' | 'over' | 'won' }

const START: Run = { snake: [[8, 8], [7, 8], [6, 8]], food: [12, 8], status: 'ready' }
const KEYS: Record<string, Cell> = {
  arrowup: [0, -1], arrowdown: [0, 1], arrowleft: [-1, 0], arrowright: [1, 0],
  w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0],
}
const same = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1]

function placeFood(snake: Cell[]): Cell {
  const free: Cell[] = []
  for (let x = 0; x < SIZE; x++) for (let y = 0; y < SIZE; y++) if (!snake.some((c) => same(c, [x, y]))) free.push([x, y])
  return free[Math.floor(Math.random() * free.length)]
}

function Snake() {
  const [run, setRun] = useState<Run>(START)
  const [record, setRecord] = useState(() => best.read('snake'))
  const root = useRef<HTMLDivElement>(null)
  const game = useRef<Run>(START)
  // Turns wait in a short queue, so two quick key presses both count
  const turns = useRef<Cell[]>([])
  const heading = useRef<Cell>([1, 0])
  const touch = useRef<Cell | null>(null)
  const score = run.snake.length - START.snake.length

  const update = (next: Run) => {
    game.current = next
    setRun(next)
  }

  const start = () => {
    turns.current = []
    heading.current = [1, 0]
    update({ ...START, food: placeFood(START.snake), status: 'playing' })
    root.current?.focus({ preventScroll: true })
  }

  const toggle = () => {
    const { status } = game.current
    if (status === 'playing') update({ ...game.current, status: 'paused' })
    else if (status === 'paused') update({ ...game.current, status: 'playing' })
    else start()
  }

  const turn = (dir: Cell) => {
    if (game.current.status === 'ready') start()
    if (game.current.status !== 'playing') return
    const last = turns.current.at(-1) ?? heading.current
    const reverses = last[0] + dir[0] === 0 && last[1] + dir[1] === 0
    if (!reverses && !same(last, dir) && turns.current.length < 3) turns.current.push(dir)
  }

  useEffect(() => root.current?.focus({ preventScroll: true }), [])

  useEffect(() => {
    if (run.status !== 'playing') return
    const t = setTimeout(() => {
      const { snake, food } = game.current
      heading.current = turns.current.shift() ?? heading.current
      const head: Cell = [snake[0][0] + heading.current[0], snake[0][1] + heading.current[1]]
      const ate = same(head, food)
      const body = ate ? snake : snake.slice(0, -1)
      const crashed = head.some((n) => n < 0 || n >= SIZE) || body.some((c) => same(c, head))
      const next = [head, ...body]
      const full = next.length === SIZE * SIZE
      if (crashed || full) {
        play(crashed ? 'lose' : 'win')
        const points = (crashed ? snake : next).length - START.snake.length
        if (points > best.read('snake')) {
          best.save('snake', points)
          setRecord(points)
        }
        update({ snake: crashed ? snake : next, food, status: crashed ? 'over' : 'won' })
        return
      }
      if (ate) play('eat')
      update({ snake: next, food: ate ? placeFood(next) : food, status: 'playing' })
    }, Math.max(70, 150 - score * 2.5))
    return () => clearTimeout(t)
  }, [run, score])

  const line = run.snake.map(([x, y]) => `${x + 0.5},${y + 0.5}`).join(' ')
  const [hx, hy] = run.snake[0]
  const message = { ready: 'Arrow keys or swipe to steer', playing: '', paused: 'Paused', over: `Game over with ${score}`, won: 'You filled the board!' }[run.status]

  return (
    <div
      ref={root}
      tabIndex={0}
      aria-label="Snake"
      onKeyDown={(e) => {
        const dir = KEYS[e.key.toLowerCase()]
        if (dir && !e.metaKey && !e.ctrlKey) {
          e.preventDefault()
          turn(dir)
        } else if (e.key === ' ' && e.target === e.currentTarget) {
          e.preventDefault()
          toggle()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && game.current.status === 'playing') update({ ...game.current, status: 'paused' })
      }}
      className="flex h-full flex-col items-center gap-3 p-4 outline-none"
    >
      <div className="flex w-full max-w-[460px] items-center justify-between">
        <p className="text-lg font-bold tabular-nums">Score {score}</p>
        <p className="text-dim tabular-nums">Best {Math.max(record, score)}</p>
        <button onClick={toggle} disabled={run.status !== 'playing' && run.status !== 'paused'} className={`${pill} bg-card disabled:opacity-40`}>
          {run.status === 'paused' ? <><Play size={15} /> Resume</> : <><Pause size={15} /> Pause</>}
        </button>
      </div>
      <div
        className="relative flex min-h-0 w-full flex-1 touch-none items-center justify-center"
        onPointerDown={(e) => { touch.current = [e.clientX, e.clientY] }}
        onPointerMove={(e) => {
          if (!touch.current) return
          const dx = e.clientX - touch.current[0]
          const dy = e.clientY - touch.current[1]
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return
          turn(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)])
          touch.current = [e.clientX, e.clientY]
        }}
        onPointerUp={() => { touch.current = null }}
        onPointerCancel={() => { touch.current = null }}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="max-h-full w-full max-w-[460px] rounded-2xl" aria-hidden="true">
          <defs>
            <pattern id="snake-board" width="2" height="2" patternUnits="userSpaceOnUse">
              <rect width="2" height="2" fill="#1d1740" />
              <path d="M0 0h1v1H0zM1 1h1v1H1z" fill="#241d4d" />
            </pattern>
          </defs>
          <rect width={SIZE} height={SIZE} fill="url(#snake-board)" />
          <circle cx={run.food[0] + 0.5} cy={run.food[1] + 0.5} r="0.36" fill="#ff5fa2" />
          <polyline points={line} fill="none" stroke="#3fd6a4" strokeWidth="0.78" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={hx + 0.5} cy={hy + 0.5} r="0.44" fill="#8df0cd" />
          <circle cx={hx + 0.36} cy={hy + 0.4} r="0.08" fill="#140f30" />
          <circle cx={hx + 0.64} cy={hy + 0.4} r="0.08" fill="#140f30" />
        </svg>
        {run.status !== 'playing' && (
          <div className="absolute flex flex-col items-center gap-3 rounded-3xl bg-[#140f30]/88 px-7 py-5 text-white">
            <p role="status" className="text-lg font-semibold">{message}</p>
            <button onClick={toggle} className={`${pill} bg-white text-slate-900`}>
              <Play size={15} /> {run.status === 'paused' ? 'Resume' : run.status === 'ready' ? 'Play' : 'Play again'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ------------------------------- Minesweeper ------------------------------ */

const LEVELS = { easy: { side: 9, mines: 10 }, medium: { side: 12, mines: 24 } }
type Level = keyof typeof LEVELS
interface Tile { mine: boolean; near: number; open: boolean; flag: boolean }
const NUMBERS = ['', 'text-[#1668dc] dark:text-[#7db2ff]', 'text-[#1b7f46] dark:text-[#6fdc9c]', 'text-[#cf2e2e] dark:text-[#ff9191]', 'text-[#6d3bd1] dark:text-[#c0a1ff]', 'text-[#a3490b] dark:text-[#ffb27a]', 'text-[#0f7b83] dark:text-[#74dce4]', '', 'text-dim']

const blank = (side: number): Tile[] => Array.from({ length: side * side }, () => ({ mine: false, near: 0, open: false, flag: false }))

function around(i: number, side: number) {
  const x = i % side
  const y = Math.floor(i / side)
  const out: number[] = []
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx
      const ny = y + dy
      if ((dx || dy) && nx >= 0 && ny >= 0 && nx < side && ny < side) out.push(ny * side + nx)
    }
  return out
}

/** Mines are placed after the first click, so it never hits one */
function layMines(tiles: Tile[], first: number, side: number, mines: number) {
  const safe = new Set([first, ...around(first, side)])
  const spots = tiles.map((_, i) => i).filter((i) => !safe.has(i))
  const mined = new Set<number>()
  while (mined.size < mines) mined.add(spots.splice(Math.floor(Math.random() * spots.length), 1)[0])
  return tiles.map((t, i) => ({ ...t, mine: mined.has(i), near: around(i, side).filter((n) => mined.has(n)).length }))
}

function Minesweeper() {
  const [level, setLevel] = useState<Level>('easy')
  const { side, mines } = LEVELS[level]
  const [tiles, setTiles] = useState(() => blank(side))
  const [status, setStatus] = useState<'ready' | 'playing' | 'lost' | 'won'>('ready')
  const [flagging, setFlagging] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [record, setRecord] = useState(() => best.read('mines-easy'))
  const grid = useRef<HTMLDivElement>(null)
  const done = status === 'lost' || status === 'won'
  const flags = tiles.filter((t) => t.flag).length

  useEffect(() => {
    if (status !== 'playing') return
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [status])

  const reset = (next: Level = level) => {
    setLevel(next)
    setTiles(blank(LEVELS[next].side))
    setStatus('ready')
    setSeconds(0)
    setRecord(best.read(`mines-${next}`))
  }

  const flag = (i: number) => {
    if (done || tiles[i].open) return
    setTiles(tiles.map((t, n) => (n === i ? { ...t, flag: !t.flag } : t)))
  }

  const open = (i: number) => {
    if (done || tiles[i].open || tiles[i].flag) return
    const next = status === 'ready' ? layMines(tiles, i, side, mines) : tiles.map((t) => ({ ...t }))
    if (next[i].mine) {
      play('lose')
      setTiles(next.map((t) => (t.mine ? { ...t, open: true } : t)))
      setStatus('lost')
      return
    }
    // Empty squares open their neighbours too
    const queue = [i]
    while (queue.length) {
      const n = queue.pop()!
      if (next[n].open || next[n].flag) continue
      next[n].open = true
      if (!next[n].near) queue.push(...around(n, side))
    }
    setTiles(next)
    if (next.every((t) => t.open || t.mine)) {
      play('win')
      setStatus('won')
      const time = Math.max(1, seconds)
      if (!record || time < record) {
        best.save(`mines-${level}`, time)
        setRecord(time)
      }
    } else setStatus('playing')
  }

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -side, ArrowDown: side }[e.key]
    if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey) flag(i)
    if (!step) return
    e.preventDefault()
    if (Math.abs(step) === 1 && Math.floor((i + step) / side) !== Math.floor(i / side)) return
    grid.current?.querySelectorAll('button')[i + step]?.focus()
  }

  return (
    <div className="flex h-full flex-col items-center gap-3 p-4">
      <div className="flex w-full max-w-[460px] flex-wrap items-center justify-between gap-2">
        <select value={level} onChange={(e) => reset(e.target.value as Level)} aria-label="Difficulty" className="rounded-full bg-card px-3 py-1.5 font-medium">
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
        </select>
        <p className="font-semibold tabular-nums">{mines - flags} left</p>
        <p className="text-dim tabular-nums">{seconds}s{record > 0 && `, best ${record}s`}</p>
        <button aria-pressed={flagging} onClick={() => setFlagging(!flagging)} className={`${pill} ${flagging ? 'bg-accent text-white' : 'bg-card'}`}>
          <Flag size={15} /> Flag
        </button>
      </div>
      <div className="@container-size flex min-h-0 w-full flex-1 items-center justify-center">
        <div
          ref={grid}
          role="group"
          aria-label="Minefield"
          onContextMenu={(e) => e.preventDefault()}
          style={{ gridTemplate: `repeat(${side}, minmax(0, 1fr)) / repeat(${side}, minmax(0, 1fr))` }}
          className="grid aspect-square w-[min(100cqw,100cqh,460px)] gap-[3px] select-none"
        >
          {tiles.map((t, i) => (
            <button
              key={i}
              aria-label={`Row ${Math.floor(i / side) + 1}, column ${(i % side) + 1}: ${t.open ? (t.mine ? 'mine' : t.near || 'empty') : t.flag ? 'flagged' : 'hidden'}`}
              onClick={() => (flagging ? flag(i) : open(i))}
              onContextMenu={(e) => {
                e.preventDefault()
                flag(i)
              }}
              onKeyDown={(e) => onKey(e, i)}
              className={`grid place-items-center rounded-[5px] font-bold ${level === 'easy' ? 'text-lg' : 'text-[15px]'} ${t.open ? (t.mine ? 'bg-[#e5484d] text-white' : `bg-card ${NUMBERS[t.near]}`) : 'bg-linear-to-b from-[#9b82f5] to-[#7a5ce6] text-white hover:brightness-110'}`}
            >
              {t.open ? (t.mine ? <Bomb size={16} /> : t.near || '') : t.flag ? <Flag size={15} fill="currentColor" /> : ''}
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-h-9 items-center gap-3">
        <p role="status" className={done ? 'text-base font-semibold' : 'text-center text-[13px] text-dim'}>
          {status === 'won' ? `Cleared in ${Math.max(1, seconds)} seconds` : status === 'lost' ? 'That was a mine' : 'Right-click to place a flag, or turn on Flag'}
        </p>
        {done && <button onClick={() => reset()} className={`${pill} bg-accent text-white`}><RotateCcw size={15} /> New game</button>}
      </div>
    </div>
  )
}
