import { useRef } from 'react'
import { APPS } from '../../data/apps'
import { useDesktopStore } from '../../Store/useDesktopStore'
import { selectActive, useWindowStore } from '../../Store/windowStore'
import DockItem from './DockItem'

const REACH = 130

export default function Dock() {
  const ref = useRef<HTMLElement>(null)
  const dockSize = useDesktopStore((s) => s.dockSize)
  const overlay = useDesktopStore((s) => s.overlay)
  const setOverlay = useDesktopStore((s) => s.setOverlay)
  const windows = useWindowStore((s) => s.windows)
  const { openApp, minimizeWindow } = useWindowStore()

  const pinned = APPS.filter((a) => a.dock)
  const extra = APPS.filter((a) => !a.dock && windows.some((w) => w.id === a.id))

  // Sizes are written straight to the elements so moving the mouse never re-renders the desktop
  const magnify = (mouseX: number | null) => {
    const items = ref.current?.querySelectorAll<HTMLElement>('[data-dock-item]')
    const boxes = [...(items ?? [])].map((el) => el.getBoundingClientRect())
    items?.forEach((el, i) => {
      const d = mouseX === null ? REACH : Math.abs(mouseX - (boxes[i].left + boxes[i].width / 2))
      const size = d >= REACH ? '' : `${dockSize * (1 + 0.42 * Math.cos((d / REACH) * (Math.PI / 2)))}px`
      el.style.width = size || 'var(--dock-icon)'
      el.style.height = size || 'var(--dock-icon)'
    })
  }

  const click = (id: string) => {
    setOverlay(null)
    if (selectActive(useWindowStore.getState())?.id === id) minimizeWindow(id)
    else openApp(id)
  }

  return (
    <nav
      ref={ref}
      aria-label="Dock"
      onPointerMove={(e) => e.pointerType === 'mouse' && magnify(e.clientX)}
      onPointerLeave={() => magnify(null)}
      className="glass fixed bottom-2 left-1/2 z-[9998] flex -translate-x-1/2 items-end gap-2 rounded-[25px] px-2.5 pt-2 pb-2.5"
      style={{
        '--dock-icon': `min(${dockSize}px, calc((100vw - 60px) / ${pinned.length + extra.length + 1} - 8px))`,
        height: 'calc(var(--dock-icon) + 18px)',
      } as React.CSSProperties}
    >
      <DockItem {...pinned[0]} running={windows.some((w) => w.id === pinned[0].id)} onClick={() => click(pinned[0].id)} />
      <DockItem
        id="launchpad"
        label="Launchpad"
        running={false}
        onClick={() => setOverlay(overlay === 'launchpad' ? null : 'launchpad')}
      />
      {pinned.slice(1).map((a) => (
        <DockItem key={a.id} {...a} running={windows.some((w) => w.id === a.id)} onClick={() => click(a.id)} />
      ))}
      {extra.length > 0 && <span className="mx-0.5 h-4/5 w-px self-center bg-current opacity-25" />}
      {extra.map((a) => (
        <DockItem key={a.id} {...a} running onClick={() => click(a.id)} />
      ))}
    </nav>
  )
}
