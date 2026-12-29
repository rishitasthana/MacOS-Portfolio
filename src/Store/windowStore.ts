import { create } from 'zustand'
import { appById } from '../data/apps'
import { play } from '../sound'

export type WindowState = 'normal' | 'minimized' | 'maximized'

export interface WindowData {
  id: string
  title: string
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  state: WindowState
  /** What a window returns to when it leaves the dock */
  restoreTo?: 'normal' | 'maximized'
  /** Place inside the app, such as a project or a note */
  route?: string
}

interface WindowStore {
  windows: WindowData[]
  topZIndex: number
  openApp: (id: string, route?: string) => void
  closeWindow: (id: string) => void
  focusWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  toggleMaximize: (id: string) => void
  setRoute: (id: string, route?: string) => void
  setBounds: (id: string, b: Partial<Pick<WindowData, 'x' | 'y' | 'width' | 'height'>>) => void
}

export const MENU_H = 28
const DOCK_H = 84
const WIDGETS_W = 352

export const useWindowStore = create<WindowStore>((set, get) => {
  const patch = (id: string, fn: (w: WindowData) => Partial<WindowData>) =>
    set((s) => ({ windows: s.windows.map((w) => (w.id === id ? { ...w, ...fn(w) } : w)) }))

  return {
    windows: [],
    topZIndex: 50,

    openApp: (id, route) => {
      const app = appById(id)
      if (!app) return
      const { windows, topZIndex } = get()
      const existing = windows.find((w) => w.id === id)
      if (existing) {
        if (route !== undefined) patch(id, () => ({ route }))
        if (existing.state === 'minimized') patch(id, (w) => ({ state: w.restoreTo ?? 'normal' }))
        get().focusWindow(id)
        return
      }
      play('open')
      const vw = window.innerWidth
      const vh = window.innerHeight
      const width = Math.min(app.width, vw - 40)
      const height = Math.min(app.height, vh - MENU_H - DOCK_H - 16)
      // Cascade so a new window never hides the last one completely
      const step = (windows.length % 6) * 26
      // Leave the widgets on the left visible when there is room for both
      const left = vw >= 1100 && vw - WIDGETS_W - width > 20 ? WIDGETS_W : 12
      const x = Math.max(left, Math.min((vw - width) / 2 - 50 + step, vw - width - 12))
      const y = Math.max(MENU_H + 10, Math.min((vh - DOCK_H - height) / 2 - 20 + step, vh - DOCK_H - height))
      set({
        windows: [...windows, { id, title: app.label, x, y, width, height, route, zIndex: topZIndex + 1, state: 'normal' }],
        topZIndex: topZIndex + 1,
      })
    },

    closeWindow: (id) => {
      play('close')
      set((s) => ({ windows: s.windows.filter((w) => w.id !== id) }))
    },

    focusWindow: (id) => {
      const { windows, topZIndex } = get()
      if (windows.find((w) => w.id === id)?.zIndex === topZIndex) return
      patch(id, () => ({ zIndex: topZIndex + 1 }))
      set({ topZIndex: topZIndex + 1 })
    },

    minimizeWindow: (id) => {
      play('minimize')
      patch(id, (w) => (w.state === 'minimized' ? {} : { state: 'minimized', restoreTo: w.state }))
    },

    toggleMaximize: (id) => patch(id, (w) => ({ state: w.state === 'maximized' ? 'normal' : 'maximized' })),

    setRoute: (id, route) => patch(id, () => ({ route })),

    setBounds: (id, b) => patch(id, () => b),
  }
})

/** The frontmost visible window, if any */
export const selectActive = (s: WindowStore) =>
  s.windows.reduce<WindowData | undefined>(
    (top, w) => (w.state !== 'minimized' && (!top || w.zIndex > top.zIndex) ? w : top),
    undefined
  )

export const useRoute = (id: string) => useWindowStore((s) => s.windows.find((w) => w.id === id)?.route)
