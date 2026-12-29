import type { ReactNode } from 'react'

/** Top strip of a window. Dragging it moves the window (see Window.tsx). */
export function Bar({ title, subtitle, left, children, inset = true, className = '' }: {
  title?: ReactNode
  subtitle?: ReactNode
  left?: ReactNode
  children?: ReactNode
  /** Leave room for the window buttons */
  inset?: boolean | 'narrow'
  className?: string
}) {
  const pad = inset === 'narrow' ? 'pl-5 @max-xl:pl-24' : inset ? 'pl-24' : 'pl-5'
  // On phones the app name is already in the header, so an empty bar disappears
  const empty = !left && !children
  return (
    <div className={`flex h-[53px] shrink-0 items-center gap-2 pr-3 select-none ${pad} phone:h-12 phone:pl-3 ${empty ? 'phone:hidden' : ''} ${className}`}>
      {left}
      {title && (
        <div className="min-w-0 flex-1 leading-tight phone:pl-1">
          <p className="truncate text-[15px] font-semibold">{title}</p>
          {subtitle && <p className="truncate text-xs opacity-65">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  )
}

/** Floating sidebar beside a content pane, like Finder and Notes */
export function Split({ sidebar, children, show = 'both', width = '@xl:w-56' }: {
  sidebar: ReactNode
  children: ReactNode
  /** Which half to show when the window is too narrow for both */
  show?: 'both' | 'sidebar' | 'main'
  width?: string
}) {
  return (
    <div className="flex h-full">
      <div className={`${show === 'sidebar' ? 'flex w-full' : 'hidden'} shrink-0 flex-col p-2 @xl:flex @xl:pr-1.5 ${width}`}>
        <nav className="scroll-thin flex-1 overflow-y-auto rounded-xl bg-side px-2 pt-11 pb-2 shadow-[inset_0_0_0_.5px_var(--rim),0_1px_5px_rgb(10_12_40/.08)] phone:pt-2">
          {sidebar}
        </nav>
      </div>
      <div className={`${show === 'sidebar' ? 'hidden @xl:flex' : 'flex'} min-w-0 flex-1 flex-col bg-win @xl:border-l @xl:border-line`}>
        {children}
      </div>
    </div>
  )
}

export function SideItem({ active, onClick, icon, children, detail }: {
  active: boolean
  onClick: () => void
  icon?: ReactNode
  children: ReactNode
  detail?: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      aria-current={active}
      className={`mb-0.5 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 phone:py-2.5 ${active ? '@xl:bg-accent @xl:text-white' : 'hover:bg-hover'}`}
    >
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{children}</span>
        {detail && <span className="block truncate text-xs opacity-70">{detail}</span>}
      </span>
    </button>
  )
}

export const iconBtn = 'grid size-8 shrink-0 place-items-center rounded-lg hover:bg-hover disabled:opacity-35 disabled:hover:bg-transparent phone:size-10'
