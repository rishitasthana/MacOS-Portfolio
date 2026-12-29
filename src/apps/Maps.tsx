import { ArrowUpRight } from 'lucide-react'
import { Bar } from './Shell'

const LAT = 12.8231
const LON = 80.0442

export default function Maps() {
  const d = 0.018
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${LON - d}%2C${LAT - d}%2C${LON + d}%2C${LAT + d}&layer=mapnik&marker=${LAT}%2C${LON}`
  return (
    <div className="flex h-full flex-col">
      <Bar title="SRM Institute of Science and Technology" subtitle="Kattankulathur, Chennai 603203">
        <a href={`https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=15/${LAT}/${LON}`} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1 text-link hover:underline">
          Larger map <ArrowUpRight size={15} />
        </a>
      </Bar>
      <iframe title="Map of Kattankulathur, Chennai" src={src} loading="lazy" className="min-h-0 w-full flex-1 bg-card" />
    </div>
  )
}
