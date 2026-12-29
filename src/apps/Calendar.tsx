import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { iconBtn } from './Shell'
import { useNow } from '../hooks'

export default function Calendar() {
  const now = useNow(60_000)
  const [offset, setOffset] = useState(0)
  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1)
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const cells = [...Array<null>(first.getDay()).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[53px] shrink-0 items-center gap-1 pr-3 pl-24 phone:pl-5">
        <h2 className="mr-auto text-xl font-bold tracking-tight">
          {first.toLocaleDateString('en-US', { month: 'long' })} <span className="font-normal">{first.getFullYear()}</span>
        </h2>
        <button className={iconBtn} aria-label="Previous month" onClick={() => setOffset(offset - 1)}><ChevronLeft size={19} /></button>
        <button className="h-8 rounded-lg px-3 font-medium hover:bg-hover" onClick={() => setOffset(0)}>Today</button>
        <button className={iconBtn} aria-label="Next month" onClick={() => setOffset(offset + 1)}><ChevronRight size={19} /></button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col border-t border-line bg-win px-3 pt-3 pb-2">
      <div className="grid grid-cols-7 pb-1.5 font-medium text-center text-[13px] text-dim">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-7 @max-sm:max-h-96">
        {cells.map((d, i) => {
          const today = offset === 0 && d === now.getDate()
          return (
            <span key={i} className="flex justify-center border-t border-line pt-1.5 tabular-nums">
              {d && (
                <span aria-current={today ? 'date' : undefined} className={`grid size-8 place-items-center rounded-full ${today ? 'bg-accent font-semibold text-white' : i % 7 === 0 || i % 7 === 6 ? 'text-dim' : ''}`}>
                  {d}
                </span>
              )}
            </span>
          )
        })}
      </div>
      </div>
    </div>
  )
}
