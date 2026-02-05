import { Link } from 'react-router-dom'

import RepoListItem from '../../components/RepoListItem'
import { useAppSelector } from '../../redux/hooks'

export default function FavoritesPage() {
  const favoritesMap = useAppSelector((s) => s.favorites.repoFullNames)
  const byFullName = useAppSelector((s) => s.repos.byFullName)

  const favoriteFullNames = Object.keys(favoritesMap)
    .filter((k) => favoritesMap[k])
    .sort((a, b) => {
      const ra = byFullName[a]
      const rb = byFullName[b]
      if (!ra && !rb) return a.localeCompare(b)
      if (!ra) return 1
      if (!rb) return -1
      return ra.updated_at < rb.updated_at ? 1 : -1
    })

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-yellow-600/20 via-amber-600/10 to-slate-950 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/20">
              <svg className="h-6 w-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Your Favorites</h1>
              <p className="mt-1 text-sm text-slate-400">
                {favoriteFullNames.length} starred repositor{favoriteFullNames.length === 1 ? 'y' : 'ies'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        {favoriteFullNames.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-slate-800 p-4">
              <svg className="h-10 w-10 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-slate-200">No favorites yet</h3>
            <p className="mt-1 text-sm text-slate-500">
              Go back to the list and star repositories to see them here.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              Browse repositories
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-slate-500">
              Showing {favoriteFullNames.length} favorited repositor{favoriteFullNames.length === 1 ? 'y' : 'ies'}
            </p>
            {favoriteFullNames.map((fullName) => (
              <RepoListItem key={fullName} fullName={fullName} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
