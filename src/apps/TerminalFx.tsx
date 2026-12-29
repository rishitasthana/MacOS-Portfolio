import { useEffect, useRef } from 'react'
import { reducedMotion } from '../hooks'

const TRAIN = `      ====        ________                ___________
  _D _|  |_______/        \\__I_I_____===__|_________|
   |(_)---  |   H\\________/ |   |        =|___ ___|
   /     |  |   H  |  |     |   |         ||_| |_||
  |      |  |   H  |__--------------------| [___] |
  | ________|___H__/__|_____/[][]~\\_______|       |
  |/ |   |-----------I_____I [][] []  D   |=======|__
__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__
 |/-=|___|=   O=====O=====O=====O|_____/~\\___/
  \\_/      \\__/  \\__/  \\__/  \\__/      \\_/`

/** Full-window Terminal shows: the "matrix" and "sl" commands */
export default function TerminalFx({ kind, done }: { kind: 'matrix' | 'sl'; done: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const train = useRef<HTMLPreElement>(null)

  useEffect(() => {
    if (reducedMotion()) return done()
    const end = setTimeout(done, kind === 'matrix' ? 9000 : 6000)
    window.addEventListener('keydown', done)
    let raf = 0

    const pre = train.current
    if (pre) {
      const width = pre.parentElement!.clientWidth
      pre.animate([{ transform: `translateX(${width}px)` }, { transform: `translateX(-${pre.offsetWidth}px)` }], { duration: 6000 })
    }

    const c = canvas.current
    const ctx = c?.getContext('2d')
    if (c && ctx) {
      c.width = c.clientWidth
      c.height = c.clientHeight
      const drops = Array.from({ length: Math.ceil(c.width / 15) }, () => Math.random() * -40)
      let last = 0
      const draw = (now: number) => {
        raf = requestAnimationFrame(draw)
        if (now - last < 45) return
        last = now
        ctx.fillStyle = 'rgb(4 10 8 / 0.12)'
        ctx.fillRect(0, 0, c.width, c.height)
        ctx.font = '15px monospace'
        drops.forEach((y, i) => {
          ctx.fillStyle = Math.random() > 0.92 ? '#e6fff0' : '#35d07f'
          ctx.fillText(String.fromCharCode(0x30a0 + Math.random() * 90), i * 15, y * 17)
          drops[i] = y * 17 > c.height && Math.random() > 0.96 ? 0 : y + 1
        })
      }
      raf = requestAnimationFrame(draw)
    }
    return () => {
      clearTimeout(end)
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', done)
    }
  }, [kind, done])

  return (
    <div onClick={done} className="absolute inset-0 flex items-center overflow-hidden bg-[#040a08] text-[#eceef5]">
      {kind === 'matrix'
        ? <canvas ref={canvas} className="size-full" aria-label="Falling green characters" />
        : <pre ref={train} aria-label="A steam train passes" className="w-max font-mono text-[13px] leading-tight">{TRAIN}</pre>}
    </div>
  )
}
