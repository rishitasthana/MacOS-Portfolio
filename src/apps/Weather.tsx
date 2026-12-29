import { describe, useWeather } from '../weather'

export default function Weather() {
  const data = useWeather()
  const now = data && data !== 'error' ? describe(data.current.weather_code) : null
  // Shared scale, so each day's bar can be compared with the others
  const lows = data && data !== 'error' ? data.daily.temperature_2m_min : [0]
  const highs = data && data !== 'error' ? data.daily.temperature_2m_max : [1]
  const lo = Math.min(...lows)
  const span = Math.max(...highs) - lo || 1

  return (
    <div className="scroll-thin h-full overflow-y-auto bg-[radial-gradient(120%_60%_at_80%_0%,#5fb4ff,transparent),linear-gradient(#1553a8,#3b83c9_60%,#4a90c8)] p-5 pt-12 text-white phone:pt-6">
      <h2 className="text-center text-2xl font-semibold">Chennai</h2>
      {data === null && <p className="mt-6 text-center">Checking the sky…</p>}
      {data === 'error' && <p className="mt-6 text-center">The forecast isn’t available right now. Try again in a few minutes.</p>}
      {data && data !== 'error' && now && (
        <>
          <p className="text-center text-7xl font-extralight tabular-nums">{Math.round(data.current.temperature_2m)}°</p>
          <p className="text-center text-base">{now.text}</p>
          <p className="mt-1 text-center text-[13px]">
            Humidity {data.current.relative_humidity_2m}%, wind {Math.round(data.current.wind_speed_10m)} km/h
          </p>
          <ul className="mx-auto mt-6 max-w-sm rounded-3xl bg-black/20 px-4 shadow-[inset_0_0_0_.75px_rgb(255_255_255/.2)]">
            {data.daily.time.map((t, i) => {
              const { Icon, text } = describe(data.daily.weather_code[i])
              return (
                <li key={t} className="flex items-center gap-3 border-t border-white/20 py-2.5 tabular-nums first:border-0">
                  <span className="w-14 font-medium">{i ? new Date(`${t}T12:00`).toLocaleDateString('en-US', { weekday: 'short' }) : 'Today'}</span>
                  <Icon size={19} aria-label={text} />
                  <span className="ml-auto w-8 text-right">{Math.round(lows[i])}°</span>
                  <span className="relative h-1.5 w-20 rounded-full bg-black/25">
                    <span
                      className="absolute inset-y-0 rounded-full bg-linear-to-r from-[#8fe0c0] to-[#ffc24a]"
                      style={{ left: `${((lows[i] - lo) / span) * 100}%`, right: `${100 - ((highs[i] - lo) / span) * 100}%` }}
                    />
                  </span>
                  <span className="w-9 text-right font-semibold">{Math.round(highs[i])}°</span>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-center text-[13px]">Weather data by <a className="underline" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo.com</a></p>
        </>
      )}
    </div>
  )
}
