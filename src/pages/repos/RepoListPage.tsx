import { useEffect, useMemo, useState } from 'react'

import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import { fetchInitialRepos, ORGS, selectFilteredRepos, setOrgFilter, setSearch } from '../../redux/reposSlice'
import RepoListItem from '../../components/RepoListItem'
import RepoCardSkeleton from '../../components/RepoCardSkeleton'
import Pagination from '../../components/Pagination'

export default function RepoListPage() {
  const dispatch = useAppDispatch()
  const status = useAppSelector((s) => s.repos.status)
  const error = useAppSelector((s) => s.repos.error)
  const { org, search } = useAppSelector((s) => s.repos.filters)
  const filteredRepos = useAppSelector(selectFilteredRepos)
  const lastFetchedAt = useAppSelector((s) => s.repos.lastFetchedAt)

  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(20)

  const totalCount = filteredRepos.length
  const totalPages = Math.max(1, Math.ceil(totalCount / perPage))
  const currentPage = Math.min(page, totalPages)

  const repos = useMemo(() => {
    const startIndex = (currentPage - 1) * perPage
    return filteredRepos.slice(startIndex, startIndex + perPage)
  }, [currentPage, filteredRepos, perPage])

  useEffect(() => {
    void dispatch(fetchInitialRepos())
  }, [dispatch])

  const offline = typeof navigator !== 'undefined' && navigator && 'onLine' in navigator ? !navigator.onLine : false
  const isLoading = status === 'loading'

  return (
    <div>
      {/* Hero header */}
      <div className="relative overflow-hidden border-b border-slate-800/50">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                  Open Source
                </span>
                {offline && (
                  <span className="inline-flex items-center rounded-md bg-yellow-500/10 px-2.5 py-1 text-xs font-medium text-yellow-400 ring-1 ring-inset ring-yellow-500/20">
                    Offline Mode
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Algorand Ecosystem
              </h1>
              <p className="max-w-xl text-sm text-slate-400">
                Discover and explore open-source repositories from the Algorand blockchain ecosystem.
              </p>
            </div>

            {/* Org badges */}
            <div className="flex flex-wrap items-center gap-2">
              {ORGS.map((orgName) => (
                <button
                  key={orgName}
                  onClick={() => {
                    setPage(1)
                    dispatch(setOrgFilter({ org: org === orgName ? 'all' : orgName }))
                  }}
                  className={`cursor-pointer group flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-all ${
                    org === orgName
                      ? 'border-indigo-500/50 bg-indigo-500/20 text-indigo-300'
                      : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:text-slate-300'
                  }`}
                >
                  <img
                    src={`https://github.com/${orgName}.png?size=40`}
                    alt={orgName}
                    className="h-5 w-5 rounded-full"
                  />
                  <span className="hidden sm:inline">{orgName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Stats row */}
          {lastFetchedAt && (
            <div className="mt-6 flex items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live data</span>
              </div>
              <span>·</span>
              <span>Updated {new Date(lastFetchedAt).toLocaleTimeString()}</span>
              <span>·</span>
              <span>{totalCount} repositories</span>
            </div>
          )}
        </div>
      </div>

      {/* Sticky filters bar */}
      <div className="sticky top-14 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Organization filter */}
          <div className="flex items-center gap-2">
            <label htmlFor="org-filter" className="text-sm font-medium text-slate-400">
              Org
            </label>
            <select
              id="org-filter"
              value={org}
              onChange={(e) => {
                setPage(1)
                dispatch(setOrgFilter({ org: e.target.value as typeof org }))
              }}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="all">All organizations</option>
              {ORGS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          {/* Search input */}
          <div className="relative flex-1 min-w-[200px]">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1)
                dispatch(setSearch({ search: e.target.value }))
              }}
              placeholder="Search repositories..."
              className="block w-full rounded-lg border border-slate-700 bg-slate-900 py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Refresh button */}
          <button
            type="button"
            onClick={() => void dispatch(fetchInitialRepos())}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {isLoading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Error state */}
        {status === 'failed' && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Failed to load repositories</span>
            </div>
            {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && repos.length === 0 && (
          <div className="space-y-4">
            {[...Array(6)].map((_, i) => (
              <RepoCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Repository list */}
        {repos.length > 0 && (
          <div className="space-y-4">
            {repos.map((r) => (
              <RepoListItem key={r.full_name} fullName={r.full_name} />
            ))}
            
            {/* Pagination */}
            <div className="pt-4 border-t border-slate-800">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalCount={totalCount}
                perPage={perPage}
                onPageChange={(nextPage) => setPage(nextPage)}
                onPerPageChange={(newPerPage) => {
                  setPerPage(newPerPage)
                  setPage(1)
                }}
              />
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && repos.length === 0 && status !== 'failed' && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-slate-800 p-4">
              <svg className="h-10 w-10 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-slate-200">No repositories found</h3>
            <p className="mt-1 text-sm text-slate-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
