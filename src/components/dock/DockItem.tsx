import { useState } from 'react'
import AppIcon from '../AppIcon'

interface DockItemProps {
  id: string
  label: string
  running: boolean
  onClick: () => void
}

export default function DockItem({ id, label, running, onClick }: DockItemProps) {
  const [hop, setHop] = useState(false)
  return (
    <button
      id={`dock-${id}`}
      data-dock-item
      onClick={() => {
        if (!running) setHop(true)
        onClick()
      }}
      aria-label={running ? `${label}, open` : label}
      className="group relative flex shrink-0 items-end rounded-xl transition-[width,height] duration-100 ease-out"
      style={{ width: 'var(--dock-icon)', height: 'var(--dock-icon)' }}
    >
      <span className={`block size-full ${hop ? '[animation:hop_.7s_ease-out]' : ''}`} onAnimationEnd={() => setHop(false)}>
        <AppIcon id={id} className="size-full drop-shadow-[0_3px_5px_rgb(4_6_30/.35)] group-active:brightness-75" />
      </span>
      <span className="menu pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
      {running && <span className="absolute -bottom-[7px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-current" />}
    </button>
  )
}
