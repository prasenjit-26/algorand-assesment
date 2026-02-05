import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { useAppSelector } from '../redux/hooks'

export default function TopNav() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const favoritesCount = useAppSelector(
    (s) => Object.keys(s.favorites.repoFullNames).filter((k) => s.favorites.repoFullNames[k]).length
  )

  const navItems = useMemo(
    () => [
      { to: '/', label: 'Repositories' },
      { to: '/favorites', label: 'Favorites', badge: favoritesCount },
    ],
    [favoritesCount],
  )

  const renderNavLink = (item: { to: string; label: string; badge?: number }, opts?: { mobile?: boolean }) => {
    const isActive = location.pathname === item.to
    const isMobile = Boolean(opts?.mobile)

    return (
      <Link
        key={item.to}
        to={item.to}
        onClick={() => setMobileOpen(false)}
        className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
          isActive
            ? 'bg-white/10 text-white'
            : 'text-slate-400 hover:bg-white/5 hover:text-white'
        } ${isMobile ? 'w-full justify-between' : ''}`}
      >
        <span className="inline-flex items-center gap-2">
          {item.to === '/' && (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
              />
            </svg>
          )}
          {item.to === '/favorites' && (
            <svg
              className="h-4 w-4"
              fill={isActive ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          )}
          {item.label}
        </span>

        {item.badge !== undefined && item.badge > 0 && (
          <span className="ml-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-500/20 px-1.5 text-xs font-semibold text-indigo-300">
            {item.badge}
          </span>
        )}
      </Link>
    )
  }

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
            <svg className="h-4.5 w-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-base font-semibold text-white sm:text-lg">Algorand Explorer</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 sm:flex">{navItems.map((item) => renderNavLink(item))}</div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-200 transition hover:bg-slate-900"
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-slate-800/60 bg-slate-950/95 backdrop-blur-xl">
          <div className="mx-auto max-w-5xl px-4 py-2">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => renderNavLink(item, { mobile: true }))}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
