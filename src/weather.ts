import { useEffect, useState } from 'react'
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSun, Snowflake, Sun } from 'lucide-react'

export interface Forecast {
  current: { temperature_2m: number; weather_code: number; relative_humidity_2m: number; wind_speed_10m: number }
  daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[] }
}

const URL_ =
  'https://api.open-meteo.com/v1/forecast?latitude=12.8231&longitude=80.0442&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata'

// WMO weather codes, grouped
export const describe = (c: number) =>
  c === 0 ? { text: 'Clear', Icon: Sun }
  : c <= 2 ? { text: 'Partly cloudy', Icon: CloudSun }
  : c === 3 ? { text: 'Overcast', Icon: Cloud }
  : c <= 48 ? { text: 'Fog', Icon: CloudFog }
  : (c >= 71 && c <= 77) || c === 85 || c === 86 ? { text: 'Snow', Icon: Snowflake }
  : c >= 95 ? { text: 'Thunderstorm', Icon: CloudLightning }
  : { text: 'Rain', Icon: CloudRain }

let request: Promise<Forecast> | undefined

/** Live Chennai forecast, fetched once per visit */
export function useWeather() {
  const [data, setData] = useState<Forecast | 'error' | null>(null)
  useEffect(() => {
    let live = true
    request ??= fetch(URL_).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    request
      .then((d) => live && setData(d))
      .catch(() => {
        request = undefined
        if (live) setData('error')
      })
    return () => {
      live = false
    }
  }, [])
  return data
}
