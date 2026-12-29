import { useEffect, useRef, useState } from 'react'

const KEYS = ['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '=']
const NAMES: Record<string, string> = { AC: 'Clear', '±': 'Change sign', '%': 'Percent', '÷': 'Divide', '×': 'Multiply', '−': 'Subtract', '+': 'Add', '=': 'Equals', '.': 'Decimal point' }
const OPS: Record<string, (a: number, b: number) => number> = {
  '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b,
}

interface State { shown: string; stored: number | null; op: string | null; fresh: boolean }
const START: State = { shown: '0', stored: null, op: null, fresh: true }

const tidy = (n: number) => (Number.isFinite(n) ? String(Number(n.toPrecision(10))) : 'Error')

function press(s: State, k: string): State {
  if (k === 'AC') return START
  if (s.shown === 'Error') return /\d/.test(k) ? { ...START, shown: k, fresh: false } : START
  if (/\d/.test(k)) {
    if (s.fresh || s.shown === '0') return { ...s, shown: k, fresh: false }
    return s.shown.length >= 12 ? s : { ...s, shown: s.shown + k }
  }
  if (k === '.') return s.fresh ? { ...s, shown: '0.', fresh: false } : s.shown.includes('.') ? s : { ...s, shown: `${s.shown}.` }
  if (k === '±') return { ...s, shown: tidy(-Number(s.shown)) }
  if (k === '%') return { ...s, shown: tidy(Number(s.shown) / 100), fresh: true }
  // An operator pressed right after another one just replaces it
  const pending = s.op !== null && s.stored !== null && !(s.fresh && k !== '=')
  const value = pending ? OPS[s.op!](s.stored!, Number(s.shown)) : Number(s.shown)
  const shown = tidy(value)
  return k === '=' ? { shown, stored: null, op: null, fresh: true } : { shown, stored: Number(shown), op: k, fresh: true }
}

const KEYBOARD: Record<string, string> = { '*': '×', '/': '÷', '-': '−', Enter: '=', Backspace: 'AC', c: 'AC' }

export default function Calculator() {
  const [state, setState] = useState(START)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => root.current?.focus({ preventScroll: true }), [])
  return (
    <div
      ref={root}
      tabIndex={0}
      aria-label="Calculator"
      role="group"
      onKeyDown={(e) => {
        const k = KEYBOARD[e.key] ?? e.key
        if (!KEYS.includes(k) || (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'BUTTON')) return
        e.preventDefault()
        setState((s) => press(s, k))
      }}
      className="flex h-full flex-col bg-[#1b1c22]/85 p-3 pt-10 phone:bg-[#1b1c22] text-white outline-none"
    >
      <output className="flex min-h-20 flex-1 items-end justify-end overflow-hidden px-2 pb-2 text-4xl font-light tabular-nums">{state.shown}</output>
      <div className="grid grid-cols-4 gap-2">
        {KEYS.map((k) => (
          <button
            key={k}
            aria-label={NAMES[k]}
            onClick={() => setState((s) => press(s, k))}
            className={`h-13 rounded-full text-center text-xl shadow-[inset_0_1px_0_rgb(255_255_255/.22)] active:brightness-125 ${k === '0' ? 'col-span-2' : ''} ${
              '÷×−+='.includes(k) ? `bg-[#f59414] text-black ${state.op === k && state.fresh ? 'ring-2 ring-white' : ''}` : 'AC±%'.includes(k) ? 'bg-[#6a6e7a]' : 'bg-[#444852]'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  )
}
