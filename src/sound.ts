import { useDesktopStore } from './Store/useDesktopStore'

// Short tones made by the browser, so there are no audio files to download.
// Each note is [frequency, start, length, volume].
type Tone = [number, number, number, number]

const SOUNDS = {
  unlock: [[261.6, 0, 1.6, 0.05], [392, 0.03, 1.6, 0.045], [523.3, 0.06, 1.7, 0.04], [659.3, 0.09, 1.8, 0.03]],
  open: [[520, 0, 0.09, 0.025], [780, 0.04, 0.12, 0.022]],
  close: [[620, 0, 0.08, 0.022], [410, 0.04, 0.11, 0.022]],
  minimize: [[700, 0, 0.07, 0.018], [350, 0.05, 0.14, 0.018]],
  sent: [[660, 0, 0.08, 0.035], [990, 0.06, 0.16, 0.03]],
  received: [[880, 0, 0.1, 0.03], [660, 0.08, 0.2, 0.03]],
  eat: [[740, 0, 0.06, 0.035], [1100, 0.04, 0.08, 0.03]],
  lose: [[330, 0, 0.18, 0.05], [247, 0.14, 0.2, 0.05], [165, 0.3, 0.35, 0.05]],
  win: [[523, 0, 0.14, 0.04], [659, 0.1, 0.14, 0.04], [784, 0.2, 0.14, 0.04], [1047, 0.3, 0.4, 0.04]],
} satisfies Record<string, Tone[]>

let ctx: AudioContext | undefined

export function play(name: keyof typeof SOUNDS) {
  if (!useDesktopStore.getState().sound) return
  // Browsers only allow sound after the visitor has clicked or typed something
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    for (const [hz, start, length, volume] of SOUNDS[name]) {
      const at = ctx.currentTime + start
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = hz
      env.gain.setValueAtTime(0, at)
      env.gain.linearRampToValueAtTime(volume, at + 0.012)
      env.gain.exponentialRampToValueAtTime(0.0001, at + length)
      osc.connect(env).connect(ctx.destination)
      osc.start(at)
      osc.stop(at + length)
    }
  } catch {
    // A browser without audio still gets the rest of the site
  }
}
