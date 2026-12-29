import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark'
export type Overlay = 'spotlight' | 'launchpad' | 'control' | null

export const ACCENTS = ['#0a6cff', '#8a4bd8', '#d6337c', '#d9480f', '#1a7f45', '#5b6472']

interface DesktopStore {
  theme: Theme
  wallpaper: string
  accent: string
  dockSize: number
  brightness: number
  sound: boolean
  booting: boolean
  locked: boolean
  overlay: Overlay
  setTheme: (theme: Theme) => void
  setWallpaper: (wallpaper: string) => void
  setAccent: (accent: string) => void
  setDockSize: (dockSize: number) => void
  setBrightness: (brightness: number) => void
  setSound: (sound: boolean) => void
  finishBoot: () => void
  restart: () => void
  setLocked: (locked: boolean) => void
  setOverlay: (overlay: Overlay) => void
}

export const useDesktopStore = create<DesktopStore>()(
  persist(
    (set) => ({
      theme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      wallpaper: 'marina',
      accent: ACCENTS[0],
      dockSize: 54,
      brightness: 100,
      sound: true,
      booting: sessionStorage.getItem('unlocked') === null,
      // Once per visit is enough
      locked: sessionStorage.getItem('unlocked') !== 'yes',
      overlay: null,
      setTheme: (theme) => set({ theme }),
      setWallpaper: (wallpaper) => set({ wallpaper }),
      setAccent: (accent) => set({ accent }),
      setDockSize: (dockSize) => set({ dockSize }),
      setBrightness: (brightness) => set({ brightness }),
      setSound: (sound) => set({ sound }),
      finishBoot: () => set({ booting: false }),
      restart: () => set({ booting: true, locked: true, overlay: null }),
      setLocked: (locked) => {
        sessionStorage.setItem('unlocked', locked ? 'no' : 'yes')
        set({ locked, overlay: null })
      },
      setOverlay: (overlay) => set({ overlay }),
    }),
    {
      name: 'desktop-settings',
      partialize: ({ theme, wallpaper, accent, dockSize, sound }) => ({ theme, wallpaper, accent, dockSize, sound }),
    }
  )
)
