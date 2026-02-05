# React + TypeScript + Vite

Algorand Explorer is a frontend-only React app that lists GitHub repositories from:

- `perawallet`
- `algorandfoundation`
- `algorand`

It supports filtering, search, favoriting, a detail view, caching, and pagination.

## Tech Stack

- React + TypeScript + Vite
- Redux Toolkit (app state)
- React Router (navigation)
- Tailwind CSS (styling)

## Features

### Repository listing

- Lists repos from the 3 organizations above
- Sorts by `updated_at` (most recently updated first)
- Organization quick filters (hero badges + dropdown)
- Free-text search (name, full name, description)

### Pagination

- Page navigation with next/prev + page numbers
- Per-page selector (10 / 20 / 50 / 100)
- Automatically resets to page 1 when search/org changes

### Favorites

- Star/unstar any repo from the list or the detail page
- Favorites persist across refresh using `localStorage`
- Dedicated Favorites page (`/favorites`)

### Repo detail page

- Route: `/repo/:owner/:name`
- Shows key stats (stars, forks, watchers, open issues)
- Links to GitHub repo + owner profile

### Caching + performance

- Repo list is cached in `localStorage`
- A 5-minute cooldown prevents refetching on quick reloads

### GitHub API pagination 

GitHub returns repos in pages (max 100 per request). The app follows the `Link` header to fetch **all pages**, so orgs with more than 100 repos are fully loaded.

## Getting Started

From the `frontend/` directory:

```bash
yarn
yarn dev
```

Build:

```bash
yarn build
```

Lint:

```bash
yarn lint
```

## Project Structure

- `src/api/github.ts`
  - GitHub API wrapper + pagination handling
- `src/redux/`
  - `reposSlice.ts`: repo fetching, caching, filters
  - `favoritesSlice.ts`: favorites + persistence
- `src/pages/`
  - `repos/RepoListPage.tsx`
  - `repoDetail/RepoDetailPage.tsx`
  - `favorites/FavoritesPage.tsx`
- `src/components/`
  - `RepoListItem.tsx`, `RepoCardSkeleton.tsx`, `Pagination.tsx`, `TopNav.tsx`

