import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Media } from '../data/media'

/** Screenshots in a row. Clicking one opens it large, like Quick Look. */
export default function MediaGallery({ items, name }: { items: Media[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null)
  if (!items.length) return null
  return (
    <section className="mt-7">
      <h3 className="mb-3 text-lg font-bold tracking-tight">See it working</h3>
      <div className="scroll-thin flex snap-x gap-4 overflow-x-auto pb-3">
        {items.map((m, i) => (
          <figure key={m.src} className="w-[min(84%,520px)] shrink-0 snap-start">
            {m.video ? (
              <video src={m.src} controls playsInline preload="metadata" className="aspect-video w-full rounded-2xl bg-black object-contain" />
            ) : (
              <button onClick={() => setOpen(i)} aria-label={`Enlarge ${m.caption}`} className="block w-full overflow-hidden rounded-2xl border border-line bg-card">
                <img src={m.src} alt={`${name}: ${m.caption}`} loading="lazy" className="aspect-video w-full object-contain" />
              </button>
            )}
            <figcaption className="mt-2 text-[13px] text-dim">{m.caption}</figcaption>
          </figure>
        ))}
      </div>
      {open !== null && <Lightbox items={items.filter((m) => !m.video)} start={items.slice(0, open).filter((m) => !m.video).length} name={name} close={() => setOpen(null)} />}
    </section>
  )
}

function Lightbox({ items, start, name, close }: { items: Media[]; start: number; name: string; close: () => void }) {
  const [i, setI] = useState(start)
  const ref = useRef<HTMLDialogElement>(null)
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length)
  const btn = 'grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25'

  useEffect(() => {
    const el = ref.current
    el?.showModal()
    return () => el?.close()
  }, [])

  return createPortal(
    <dialog
      ref={ref}
      aria-label={items[i].caption}
      onCancel={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
        e.stopPropagation()
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none flex-col items-center justify-center gap-4 bg-black/85 p-6 text-white open:flex"
    >
      <button onClick={close} aria-label="Close" className={`${btn} absolute top-4 right-4`}><X size={20} /></button>
      <img src={items[i].src} alt={`${name}: ${items[i].caption}`} className="min-h-0 max-w-full rounded-xl object-contain" />
      <div className="flex items-center gap-4">
        {items.length > 1 && <button onClick={() => go(-1)} aria-label="Previous" className={btn}><ChevronLeft size={20} /></button>}
        <p>{items[i].caption}</p>
        {items.length > 1 && <button onClick={() => go(1)} aria-label="Next" className={btn}><ChevronRight size={20} /></button>}
      </div>
    </dialog>,
    document.body
  )
}
