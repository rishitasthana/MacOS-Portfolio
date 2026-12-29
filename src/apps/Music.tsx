import { useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import Wallpaper from '../components/Wallpaper'

// Every track is played live by the browser from these chords, so there are no audio files
const TRACKS = [
  { title: 'Marina Dusk', art: 'marina', beat: 0.42, chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]] },
  { title: 'Monsoon Night', art: 'monsoon', beat: 0.55, chords: [[50, 57, 60, 65], [46, 53, 58, 62], [53, 57, 60, 65], [48, 55, 58, 64]] },
  { title: 'First Light', art: 'dawn', beat: 0.34, chords: [[48, 55, 59, 64], [52, 55, 59, 62], [53, 57, 60, 64], [50, 55, 59, 62]] },
]
const ORDER = [0, 2, 1, 3, 2, 1, 3, 2]
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

function note(ctx: AudioContext, out: AudioNode, midi: number, at: number, length: number, gain: number, type: OscillatorType) {
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = type
  osc.frequency.value = hz(midi)
  env.gain.setValueAtTime(0, at)
  env.gain.linearRampToValueAtTime(gain, at + Math.min(0.3, length * 0.1))
  env.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(env).connect(out)
  osc.start(at)
  osc.stop(at + length)
}

export default function Music() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.6)
  const master = useRef<GainNode | null>(null)
  const track = TRACKS[index]

  useEffect(() => {
    if (!playing) return
    const { chords, beat } = TRACKS[index]
    const ctx = new AudioContext()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.frequency.value = 1800
    gain.connect(filter).connect(ctx.destination)
    master.current = gain
    let step = 0
    let next = ctx.currentTime + 0.08
    // Schedule a little ahead of the clock so timing stays steady
    const tick = () => {
      while (next < ctx.currentTime + 0.6) {
        const chord = chords[Math.floor(step / 8) % chords.length]
        if (step % 8 === 0) {
          chord.forEach((n) => note(ctx, gain, n, next, beat * 9, 0.05, 'triangle'))
          note(ctx, gain, chord[0] - 12, next, beat * 8, 0.14, 'sine')
        }
        note(ctx, gain, chord[ORDER[step % 8]] + 12, next, beat * 3, 0.07, 'sine')
        step++
        next += beat
      }
    }
    tick()
    const timer = setInterval(tick, 150)
    return () => {
      clearInterval(timer)
      master.current = null
      void ctx.close()
    }
  }, [playing, index])

  useEffect(() => {
    if (master.current) master.current.gain.value = volume
  }, [volume, playing, index])

  const skip = (d: number) => setIndex((i) => (i + d + TRACKS.length) % TRACKS.length)
  const btn = 'grid size-11 place-items-center rounded-full hover:bg-white/15'

  return (
    <div className="relative h-full overflow-hidden text-white">
      <Wallpaper id={track.art} thumb className="absolute inset-0 size-full scale-125 blur-2xl" />
      <span className="absolute inset-0 bg-black/45" />
      <div className="scroll-thin relative flex h-full flex-col overflow-y-auto p-6 pt-12 phone:pt-6">
      <Wallpaper id={track.art} thumb className={`mx-auto aspect-square w-full max-w-60 rounded-2xl shadow-2xl transition-transform duration-500 ${playing ? '' : 'scale-90'}`} />
      <div className="mt-4 text-center">
        <h2 className="text-xl font-bold tracking-tight">{track.title}</h2>
        <p className="text-[13px] text-white/85">Played live by your browser</p>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button className={btn} aria-label="Previous track" onClick={() => skip(-1)}><SkipBack fill="currentColor" size={21} /></button>
        <button className="grid size-14 place-items-center rounded-full bg-white text-slate-900" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} />}
        </button>
        <button className={btn} aria-label="Next track" onClick={() => skip(1)}><SkipForward fill="currentColor" size={21} /></button>
      </div>
      <label className="mx-auto mt-3 flex w-full max-w-56 items-center gap-2.5 text-white/85">
        <Volume2 size={17} />
        <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(+e.target.value)} aria-label="Volume" className="w-full accent-white" />
      </label>
      <ol className="mt-4">
        {TRACKS.map((t, i) => (
          <li key={t.title}>
            <button onClick={() => { setIndex(i); setPlaying(true) }} aria-current={i === index} className={`flex w-full items-center justify-between rounded-xl px-3 py-2 ${i === index ? 'bg-white/20 font-semibold' : 'hover:bg-white/15'}`}>
              {t.title}
              {i === index && playing && (
                <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                  {[0.5, 0.8, 0.6, 0.7].map((d, k) => (
                    <span key={k} className="h-full w-[3px] origin-bottom rounded-full bg-white" style={{ animation: `eq ${d}s ease-in-out infinite alternate` }} />
                  ))}
                </span>
              )}
            </button>
          </li>
        ))}
      </ol>
      </div>
    </div>
  )
}
