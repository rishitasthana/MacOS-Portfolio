import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import AppIcon from '../AppIcon'
import { profile } from '../../data/portfolio'
import { useWindowStore } from '../../Store/windowStore'

/** One notification after unlocking, then it gets out of the way */
export default function Welcome() {
  const [shown, setShown] = useState(false)
  const openApp = useWindowStore((s) => s.openApp)
  useEffect(() => {
    const a = setTimeout(() => setShown(true), 1600)
    const b = setTimeout(() => setShown(false), 8500)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [])
  if (!shown) return null
  return (
    <div role="status" className="menu fixed top-10 right-3 z-[9990] flex w-[350px] items-center gap-3 rounded-[22px] p-3 [animation:slide-left_.45s_cubic-bezier(.2,.9,.25,1)]">
      <button className="flex min-w-0 flex-1 items-center gap-3" onClick={() => { setShown(false); openApp('messages') }}>
        <AppIcon id="messages" className="size-10 shrink-0" />
        <span className="min-w-0 text-[13px] leading-snug">
          <span className="block font-semibold">{profile.firstName}</span>
          Welcome! I’m looking for a technology internship. Ask me anything.
        </span>
      </button>
      <button onClick={() => setShown(false)} aria-label="Dismiss" className="grid size-7 shrink-0 place-items-center self-start rounded-full bg-hover"><X size={14} /></button>
    </div>
  )
}
