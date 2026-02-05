import { Link } from 'react-router-dom'

import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { toggleFavorite } from '../redux/favoritesSlice'

type Props = {
  fullName: string
}

const ORG_COLORS: Record<string, string> = {
  perawallet: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  algorandfoundation: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  algorand: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
}

export default function RepoListItem({ fullName }: Props) {
  const dispatch = useAppDispatch()
  const repo = useAppSelector((s) => s.repos.byFullName[fullName])
  const isFavorite = useAppSelector((s) => Boolean(s.favorites.repoFullNames[fullName]))

  if (!repo) return null

  const orgColor = ORG_COLORS[repo.org] ?? 'bg-slate-500/10 text-slate-400 border-slate-500/20'

  return (
    <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition-all hover:border-slate-700 hover:bg-slate-900/80">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <Link
            to={`/repo/${repo.owner.login}/${repo.name}`}
            className="inline-flex items-center gap-2 text-lg font-semibold text-slate-100 transition-colors hover:text-indigo-400"
          >
            <svg className="h-5 w-5 flex-shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <span className="truncate">{repo.name}</span>
          </Link>
          <p className="mt-0.5 text-sm text-slate-500 truncate">{repo.full_name}</p>
        </div>

        <button
          type="button"
          onClick={() => dispatch(toggleFavorite({ fullName }))}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border transition-all ${isFavorite
              ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20'
              : 'border-slate-700 bg-slate-800/50 text-slate-500 hover:border-slate-600 hover:text-slate-300'
            }`}
        >
          {isFavorite ? (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          )}
        </button>
      </div>

      {repo.description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-400 line-clamp-2">
          {repo.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className={`flex items-center gap-2 rounded-full border px-2.5 py-1 ${orgColor}`}>
          <img
            src={`https://github.com/${repo.org}.png?size=20`}
            alt={repo.org}
            className="h-4 w-4 rounded-full"
          />
          <span className={`inline-flex items-center  text-xs font-medium `}>
            {repo.org}
          </span>
        </div>
        {repo.language && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-2.5 py-1 text-xs font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            {repo.language}
          </span>
        )}

        <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/50 px-2.5 py-1 text-xs font-medium text-slate-400">
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {repo.stargazers_count.toLocaleString()}
        </span>

        <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/50 px-2.5 py-1 text-xs font-medium text-slate-400">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {new Date(repo.updated_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  )
}
