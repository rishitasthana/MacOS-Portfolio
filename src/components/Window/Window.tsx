import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { MENU_H, useWindowStore, type WindowData } from '../../Store/windowStore'
import { reducedMotion } from '../../hooks'

const MIN_W = 280
const MIN_H = 260

type Edge = 'e' | 's' | 'w' | 'se' | 'sw'
const HANDLES: { edge: Edge; style: React.CSSProperties }[] = [
  { edge: 'e', style: { right: 0, top: 18, bottom: 18, width: 5, cursor: 'ew-resize' } },
  { edge: 'w', style: { left: 0, top: 18, bottom: 18, width: 5, cursor: 'ew-resize' } },
  { edge: 's', style: { bottom: 0, left: 18, right: 18, height: 5, cursor: 'ns-resize' } },
  { edge: 'se', style: { right: 0, bottom: 0, width: 20, height: 20, cursor: 'nwse-resize' } },
  { edge: 'sw', style: { left: 0, bottom: 0, width: 20, height: 20, cursor: 'nesw-resize' } },
]

/** Follows the pointer until it is released */
function trackPointer(e: React.PointerEvent, onMove: (dx: number, dy: number) => void) {
  if (e.button !== 0) return
  const { clientX, clientY } = e
  const move = (ev: PointerEvent) => onMove(ev.clientX - clientX, ev.clientY - clientY)
  const stop = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', stop)
    window.removeEventListener('pointercancel', stop)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', stop)
  window.addEventListener('pointercancel', stop)
}

export default function Window({ data, active, children }: { data: WindowData; active: boolean; children: ReactNode }) {
  const { focusWindow, closeWindow, minimizeWindow, toggleMaximize, setBounds } = useWindowStore()
  const ref = useRef<HTMLDivElement>(null)
  const { id, state } = data
  const minimized = state === 'minimized'
  const maximized = state === 'maximized'
  const wasMinimized = useRef(false)

  // Open animation, and focus so the keyboard lands in the new window
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!el.contains(document.activeElement)) el.focus({ preventScroll: true })
    if (reducedMotion()) return
    const tween = gsap.fromTo(
      el,
      { scale: 0.92, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity' }
    )
    return () => {
      tween.revert()
    }
  }, [])

  // Shrink into the dock icon, and grow back out of it
  useEffect(() => {
    const el = ref.current
    if (!el || wasMinimized.current === minimized) return
    wasMinimized.current = minimized
    const dock = document.getElementById(`dock-${id}`)?.getBoundingClientRect()
    const box = { left: el.offsetLeft, top: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }
    const away = {
      x: (dock ? dock.left + dock.width / 2 : window.innerWidth / 2) - (box.left + box.w / 2),
      y: (dock ? dock.top : window.innerHeight) - (box.top + box.h / 2),
      scale: 0.06,
      opacity: 0,
    }
    const duration = reducedMotion() ? 0 : 0.34
    gsap.killTweensOf(el)
    if (minimized) {
      gsap.to(el, { ...away, duration, ease: 'power3.in', onComplete: () => void gsap.set(el, { visibility: 'hidden' }) })
    } else {
      gsap.set(el, { visibility: 'visible' })
      gsap.fromTo(el, away, {
        x: 0, y: 0, scale: 1, opacity: 1, duration, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
      })
    }
  }, [minimized, id])

  const close = () => {
    if (!ref.current || reducedMotion()) return closeWindow(id)
    gsap.to(ref.current, { scale: 0.94, opacity: 0, duration: 0.14, ease: 'power2.in', onComplete: () => closeWindow(id) })
  }

  // The top strip of any app moves the window, except where something can be clicked
  const onHandle = (e: React.MouseEvent) =>
    e.clientY - (ref.current?.getBoundingClientRect().top ?? 0) < 53 &&
    !(e.target as HTMLElement).closest('button, a, input, textarea, select, .resize-handle')

  const drag = (e: React.PointerEvent) => {
    if (maximized || !onHandle(e)) return
    const { x, y, width } = data
    trackPointer(e, (dx, dy) =>
      setBounds(id, {
        x: Math.max(80 - width, Math.min(x + dx, window.innerWidth - 80)),
        y: Math.max(MENU_H, Math.min(y + dy, window.innerHeight - 60)),
      })
    )
  }

  const resize = (e: React.PointerEvent, edge: Edge) => {
    const { x, width, height } = data
    trackPointer(e, (dx, dy) => {
      const b: Parameters<typeof setBounds>[1] = {}
      if (edge.includes('e')) b.width = Math.max(MIN_W, width + dx)
      if (edge.includes('s')) b.height = Math.max(MIN_H, height + dy)
      if (edge.includes('w')) {
        b.width = Math.max(MIN_W, width - dx)
        b.x = x + width - b.width
      }
      setBounds(id, b)
    })
  }

  // While minimized, keep the last shape so the animation has something to shrink
  const full = maximized || (minimized && data.restoreTo === 'maximized')
  const style: React.CSSProperties = full
    ? { left: 0, top: MENU_H, width: '100%', height: `calc(100% - ${MENU_H}px)`, borderRadius: 0, zIndex: data.zIndex }
    : { left: data.x, top: data.y, width: data.width, height: data.height, zIndex: data.zIndex }

  return (
    <section
      ref={ref}
      role="dialog"
      aria-label={data.title}
      tabIndex={-1}
      inert={minimized}
      style={style}
      className={`window-frame outline-none ${active ? 'is-active' : ''}`}
      onPointerDownCapture={() => focusWindow(id)}
      onPointerDown={drag}
      onDoubleClick={(e) => onHandle(e) && toggleMaximize(id)}
    >
      <div className="traffic-lights" onDoubleClick={(e) => e.stopPropagation()}>
        <button className="traffic-light tl-close" onClick={close} aria-label={`Close ${data.title}`}>
          <svg width="8" height="8" viewBox="0 0 8 8" stroke="currentColor" strokeWidth="1.4"><path d="m1.5 1.5 5 5M6.5 1.5l-5 5" /></svg>
        </button>
        <button className="traffic-light tl-minimize" onClick={() => minimizeWindow(id)} aria-label={`Minimize ${data.title}`}>
          <svg width="8" height="8" viewBox="0 0 8 8" stroke="currentColor" strokeWidth="1.4"><path d="M1 4h6" /></svg>
        </button>
        <button className="traffic-light tl-maximize" onClick={() => toggleMaximize(id)} aria-label={`${maximized ? 'Restore' : 'Maximize'} ${data.title}`}>
          <svg width="8" height="8" viewBox="0 0 8 8" stroke="currentColor" strokeWidth="1.4"><path d="M1 4h6M4 1v6" /></svg>
        </button>
      </div>
      <div className="window-content">{children}</div>
      {!full &&
        HANDLES.map((h) => (
          <div key={h.edge} className="resize-handle" style={h.style} onPointerDown={(e) => resize(e, h.edge)} />
        ))}
    </section>
  )
}
