import { useEffect, useState } from 'react'
import { profile } from './data/portfolio'

export interface Day { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
interface Year { total: number; days: Day[] }

let request: Promise<Year> | undefined

/** The last year of GitHub contributions. GitHub's own API needs a secret key, so this uses a public mirror. */
export function useContributions() {
  const [data, setData] = useState<Year | 'error' | null>(null)
  useEffect(() => {
    let live = true
    request ??= fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { contributions: Day[] }) => ({
        total: j.contributions.reduce((sum, d) => sum + d.count, 0),
        days: [...j.contributions].sort((a, b) => a.date.localeCompare(b.date)),
      }))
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
