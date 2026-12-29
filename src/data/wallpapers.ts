const files = import.meta.glob<string>('../assets/wallpapers/*.webp', { eager: true, query: '?url', import: 'default' })
const url = (name: string) => files[`../assets/wallpapers/${name}.webp`]

export const WALLPAPERS = [
  { id: 'marina', name: 'Marina Dusk' },
  { id: 'dawn', name: 'First Light' },
  { id: 'ghats', name: 'Western Ghats' },
  { id: 'monsoon', name: 'Monsoon Night' },
  { id: 'dunes', name: 'Thar' },
  { id: 'orchid', name: 'Orchid' },
].map((w) => ({ ...w, full: url(w.id), thumb: url(`${w.id}-thumb`) }))

export const wallpaperById = (id: string) => WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0]
