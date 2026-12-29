import type { ReactNode } from 'react'
import AppIcon from '../AppIcon'
import { projects } from '../../data/portfolio'
import Heatmap from '../Heatmap'
import { useContributions } from '../../contributions'
import { useNow } from '../../hooks'
import { useWindowStore } from '../../Store/windowStore'
import { describe, useWeather } from '../../weather'

function Card({ onClick, label, className = '', children }: { onClick: () => void; label: string; className?: string; children: ReactNode }) {
  return (
    <button aria-label={label} onClick={onClick} className={`glass on-wall relative overflow-hidden rounded-[24px] p-4 transition-transform duration-200 hover:scale-[1.02] active:scale-[.98] ${className}`}>
      {children}
    </button>
  )
}

function Clock() {
  const now = useNow()
  const s = now.getSeconds()
  const m = now.getMinutes() + s / 60
  const h = (now.getHours() % 12) + m / 60
  const hand = (deg: number, y: number, w: number, color = '#1a1b21') => (
    <line x1="50" y1="50" x2="50" y2={y} stroke={color} strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />
  )
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      <circle cx="50" cy="50" r="49" fill="#fff" fillOpacity=".94" />
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} x1="50" y1="4" x2="50" y2={i % 5 ? 6.5 : 9} stroke="#1a1b21" strokeOpacity={i % 5 ? 0.35 : 0.85} strokeWidth={i % 5 ? 0.7 : 1.3} transform={`rotate(${i * 6} 50 50)`} />
      ))}
      {[12, 3, 6, 9].map((n, i) => (
        <text key={n} x={[50, 83, 50, 17][i]} y={[21, 54, 87, 54][i]} textAnchor="middle" fontSize="11" fontWeight="600" fill="#1a1b21">{n}</text>
      ))}
      {hand(h * 30, 27, 4)}
      {hand(m * 6, 14, 3)}
      {hand(s * 6, 10, 1.1, '#ff8a00')}
      <circle cx="50" cy="50" r="2.6" fill="#ff8a00" />
    </svg>
  )
}

export default function Widgets({ phone }: { phone?: boolean }) {
  const now = useNow(60_000)
  const openApp = useWindowStore((s) => s.openApp)
  const weather = useWeather()
  const activity = useContributions()
  const wx = weather && weather !== 'error' ? weather : null
  const sky = wx && describe(wx.current.weather_code)
  const lead = projects[0]

  const forecast = (
    <Card label="Open Weather" onClick={() => openApp('weather')} className={phone ? 'aspect-square' : 'col-span-2'}>
      <span className="flex h-full flex-col justify-between">
        <span className="flex items-start justify-between">
          <span>
            <span className="block font-semibold">Chennai</span>
            <span className="block text-4xl font-light tracking-tight tabular-nums">{wx ? `${Math.round(wx.current.temperature_2m)}°` : '–'}</span>
          </span>
          {sky && <sky.Icon size={phone ? 24 : 30} fill="currentColor" strokeWidth={1.2} />}
        </span>
        <span className="mt-1.5 block text-[13px] font-medium">
          {sky && wx ? phone ? sky.text : `${sky.text}, ${Math.round(wx.daily.temperature_2m_max[0])}° / ${Math.round(wx.daily.temperature_2m_min[0])}°` : 'Forecast in the Weather app'}
        </span>
      </span>
    </Card>
  )

  if (phone)
    return (
      <div className="grid grid-cols-2 gap-3.5 px-5">
        {forecast}
        <Card label={`Open ${lead.name}`} onClick={() => openApp('appstore', lead.id)} className="aspect-square">
          <span className="flex h-full flex-col justify-between">
            <AppIcon id={lead.id} className="size-12" />
            <span>
              <span className="block font-semibold">{lead.name}</span>
              <span className="line-clamp-2 block text-[13px] leading-snug">{lead.tagline}</span>
            </span>
          </span>
        </Card>
      </div>
    )

  return (
    <aside aria-label="Widgets" className="absolute top-11 left-5 hidden w-[316px] grid-cols-2 gap-3.5 min-[1100px]:grid">
      <Card label="Open Calendar" onClick={() => openApp('calendar')} className="aspect-square">
        <span className="block text-[15px] font-semibold">{now.toLocaleDateString('en-US', { weekday: 'long' })}</span>
        <span className="block text-6xl leading-none font-light tracking-tight tabular-nums">{now.getDate()}</span>
        <span className="mt-3 block text-[13px] font-medium">{now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
      </Card>
      <Card label="Clock, open Calendar" onClick={() => openApp('calendar')} className="aspect-square !p-3"><Clock /></Card>
      {forecast}
      <Card label="See all projects" onClick={() => openApp('appstore')} className="col-span-2">
        <span className="mb-2.5 block font-semibold">Projects</span>
        <span className="flex justify-between">
          {projects.map((p) => (
            <span key={p.id} className="flex w-[66px] flex-col items-center gap-1.5 text-[11px] font-medium">
              <AppIcon id={p.id} className="size-12" /> {p.name}
            </span>
          ))}
        </span>
      </Card>
      {activity && activity !== 'error' && (
        <Card label="Open GitHub activity" onClick={() => openApp('safari', 'github')} className="col-span-2 [@media(max-height:690px)]:hidden">
          <span className="mb-2 flex items-baseline justify-between gap-3">
            <span className="font-semibold">GitHub</span>
            <span className="text-[13px] font-medium">{activity.total.toLocaleString('en-US')} contributions in a year</span>
          </span>
          <Heatmap days={activity.days} weeks={26} onGlass className="w-full" />
        </Card>
      )}
    </aside>
  )
}
