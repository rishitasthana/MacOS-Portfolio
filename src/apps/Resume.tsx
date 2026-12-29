import { useEffect, useRef, useState } from 'react'
import { Download, ZoomIn, ZoomOut } from 'lucide-react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'
import { Bar, iconBtn } from './Shell'
import { profile } from '../data/portfolio'

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

export default function Resume() {
  const box = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [pages, setPages] = useState(0)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setFit(Math.min(el.clientWidth - 32, 900)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="flex h-full flex-col">
      <Bar title="Resume.pdf">
        <button className={iconBtn} aria-label="Zoom out" disabled={zoom <= 0.6} onClick={() => setZoom((z) => z - 0.2)}><ZoomOut size={17} /></button>
        <button className={iconBtn} aria-label="Zoom in" disabled={zoom >= 2.4} onClick={() => setZoom((z) => z + 0.2)}><ZoomIn size={17} /></button>
        <a href={profile.resume} download className="ml-2 flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-[13px] font-semibold text-white">
          <Download size={15} /> Download
        </a>
      </Bar>
      <div ref={box} className="scroll-thin min-h-0 flex-1 overflow-auto border-t border-line bg-hover p-4">
        <Document
          file={profile.resume}
          externalLinkTarget="_blank"
          onLoadSuccess={(d) => setPages(d.numPages)}
          loading={<p className="p-4 text-dim">Loading resume…</p>}
          error={<p className="p-4 text-dim">The preview couldn’t load. Use Download to get the PDF.</p>}
        >
          {fit > 0 &&
            Array.from({ length: pages }, (_, i) => (
              <Page key={i} pageNumber={i + 1} width={fit * zoom} className="mx-auto mb-3 w-fit overflow-hidden rounded-sm shadow-xl" />
            ))}
        </Document>
      </div>
    </div>
  )
}
