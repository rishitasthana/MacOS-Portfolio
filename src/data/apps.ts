export interface AppMeta {
  id: string
  label: string
  width: number
  height: number
  /** Shown in the dock on desktop */
  dock?: boolean
  /** Shown in the bottom bar on phones */
  phoneDock?: boolean
}

export const APPS: AppMeta[] = [
  { id: 'finder', label: 'Finder', width: 860, height: 520, dock: true },
  { id: 'about', label: 'About Me', width: 780, height: 560, dock: true },
  { id: 'appstore', label: 'App Store', width: 1060, height: 680, dock: true, phoneDock: true },
  { id: 'resume', label: 'Resume', width: 800, height: 700, dock: true, phoneDock: true },
  { id: 'notes', label: 'Notes', width: 900, height: 590, dock: true, phoneDock: true },
  { id: 'safari', label: 'Safari', width: 1040, height: 660, dock: true },
  { id: 'mail', label: 'Mail', width: 680, height: 540, dock: true, phoneDock: true },
  { id: 'messages', label: 'Messages', width: 820, height: 600, dock: true },
  { id: 'contacts', label: 'Contacts', width: 400, height: 620, dock: true },
  { id: 'terminal', label: 'Terminal', width: 760, height: 500, dock: true },
  { id: 'photos', label: 'Photos', width: 900, height: 600, dock: true },
  { id: 'music', label: 'Music', width: 380, height: 600, dock: true },
  { id: 'calendar', label: 'Calendar', width: 720, height: 600, dock: true },
  { id: 'maps', label: 'Maps', width: 840, height: 560 },
  { id: 'weather', label: 'Weather', width: 400, height: 660 },
  { id: 'calculator', label: 'Calculator', width: 268, height: 430 },
  { id: 'games', label: 'Games', width: 520, height: 640, dock: true },
  { id: 'settings', label: 'Settings', width: 780, height: 560, dock: true },
]

export const appById = (id: string) => APPS.find((a) => a.id === id)
