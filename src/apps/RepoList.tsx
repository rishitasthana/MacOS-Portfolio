import { GitFork, Star } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useRepos } from '../hooks'

const ago = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

/** Live list of public GitHub repositories */
export default function RepoList({ limit }: { limit?: number }) {
  const state = useRepos()
  if (state.status === 'loading') return <p className="py-4 text-dim">Loading repositories from GitHub…</p>
  if (state.status === 'error')
    return (
      <p className="py-4 text-dim">
        GitHub didn’t answer. <a className="text-link underline" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">See the repositories on github.com</a>.
      </p>
    )
  return (
    <ul className="grid grid-cols-1 gap-3 @2xl:grid-cols-2">
      {state.repos.slice(0, limit).map((r) => (
        <li key={r.id}>
          <a href={r.html_url} target="_blank" rel="noreferrer" className="group block h-full rounded-2xl bg-card p-4 hover:bg-hover">
            <span className="font-semibold text-link group-hover:underline">{r.name}</span>
            {r.description && <span className="mt-0.5 line-clamp-2 block text-dim">{r.description}</span>}
            <span className="mt-1 flex items-center gap-3 text-[13px] text-dim">
              {r.language && <span>{r.language}</span>}
              {r.stargazers_count > 0 && <span className="flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>}
              {r.fork && <span className="flex items-center gap-1"><GitFork size={12} /> Fork</span>}
              <span>Updated {ago(r.pushed_at)}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
