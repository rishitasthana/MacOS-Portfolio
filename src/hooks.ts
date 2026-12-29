import { useEffect, useState, useSyncExternalStore } from 'react'
import { profile } from './data/portfolio'

const phoneQuery = window.matchMedia('(max-width: 719px), (max-height: 480px) and (pointer: coarse)')

export const useIsPhone = () =>
  useSyncExternalStore(
    (cb) => {
      phoneQuery.addEventListener('change', cb)
      return () => phoneQuery.removeEventListener('change', cb)
    },
    () => phoneQuery.matches
  )

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useNow(everyMs = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), everyMs)
    return () => clearInterval(t)
  }, [everyMs])
  return now
}

export interface Repo {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  fork: boolean
  stargazers_count: number
  pushed_at: string
}

type RepoState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; repos: Repo[] }

let repoRequest: Promise<Repo[]> | undefined

/** Public repositories, straight from GitHub, fetched once per visit */
export function useRepos(): RepoState {
  const [state, setState] = useState<RepoState>({ status: 'loading' })
  useEffect(() => {
    let live = true
    repoRequest ??= fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`
    ).then((r) => {
      if (!r.ok) throw new Error(`GitHub answered ${r.status}`)
      return r.json()
    })
    repoRequest
      .then((repos) => live && setState({ status: 'ready', repos }))
      .catch(() => {
        repoRequest = undefined
        if (live) setState({ status: 'error' })
      })
    return () => {
      live = false
    }
  }, [])
  return state
}
