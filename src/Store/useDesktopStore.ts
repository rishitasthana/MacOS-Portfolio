interface WindowState {
  id: string
  isOpen: boolean
  isMinimized: boolean
  zIndex: number
  position: { x: number; y: number }
  size: { width: number; height: number }
}
interface DesktopStore {
  windows: Record<string, WindowState>
  activeWindowId: string | null
  zCounter: number
  isDarkMode: boolean
  openApp: (id: string) => void
  closeApp: (id: string) => void
  focusWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  toggleTheme: () => void
}
  
