import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import { getRepo, listOrgRepos } from '../api/github'
import type { GitHubRepo } from '../api/github'
import type { RootState } from './store'

export const ORGS = ['perawallet', 'algorandfoundation', 'algorand'] as const
export type Org = (typeof ORGS)[number]

type RepoEntity = GitHubRepo & { org: Org }

export type ReposState = {
  byFullName: Record<string, RepoEntity>
  allFullNames: string[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  filters: {
    org: Org | 'all'
    search: string
  }
  lastFetchedAt: number | null
}

const CACHE_KEY = 'reposCache'

function loadCache(): Pick<ReposState, 'byFullName' | 'allFullNames' | 'lastFetchedAt'> {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return { byFullName: {}, allFullNames: [], lastFetchedAt: null }
    const parsed = JSON.parse(raw) as {
      byFullName?: Record<string, RepoEntity>
      allFullNames?: string[]
      lastFetchedAt?: number
    }

    return {
      byFullName: parsed.byFullName ?? {},
      allFullNames: parsed.allFullNames ?? [],
      lastFetchedAt: parsed.lastFetchedAt ?? null,
    }
  } catch {
    return { byFullName: {}, allFullNames: [], lastFetchedAt: null }
  }
}

function persistCache(state: ReposState) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        byFullName: state.byFullName,
        allFullNames: state.allFullNames,
        lastFetchedAt: state.lastFetchedAt,
      }),
    )
  } catch {
    // ignore
  }
}

export const fetchInitialRepos = createAsyncThunk<RepoEntity[], void, { state: RootState }>(
  'repos/fetchInitial',
  async (_, { signal }) => {
    const results = await Promise.all(ORGS.map(async (org) => ({ org, repos: await listOrgRepos(org, signal) })))

    const merged: RepoEntity[] = []
    for (const { org, repos } of results) {
      for (const r of repos) merged.push({ ...r, org })
    }

    merged.sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1))
    return merged
  },
  {
    condition: (_, { getState }) => {
      const s = getState().repos
      if (s.status === 'loading') return false
      if (s.lastFetchedAt && Date.now() - s.lastFetchedAt < 5 * 60 * 1000) return false
      return true
    },
  },
)

export const fetchRepoByFullName = createAsyncThunk<RepoEntity, { owner: string; name: string }, { state: RootState }>(
  'repos/fetchOne',
  async ({ owner, name }, { signal }) => {
    const repo = await getRepo(owner, name, signal)
    const org = (repo.owner.login.toLowerCase() as Org) || 'algorand'
    return { ...repo, org }
  },
)

const cached = loadCache()

const initialState: ReposState = {
  byFullName: cached.byFullName,
  allFullNames: cached.allFullNames,
  status: 'idle',
  error: null,
  filters: {
    org: 'all',
    search: '',
  },
  lastFetchedAt: cached.lastFetchedAt,
}

const reposSlice = createSlice({
  name: 'repos',
  initialState,
  reducers: {
    setOrgFilter(state, action: PayloadAction<{ org: ReposState['filters']['org'] }>) {
      state.filters.org = action.payload.org
    },
    setSearch(state, action: PayloadAction<{ search: string }>) {
      state.filters.search = action.payload.search
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInitialRepos.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchInitialRepos.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.error = null

        const byFullName: Record<string, RepoEntity> = {}
        const allFullNames: string[] = []

        for (const repo of action.payload) {
          byFullName[repo.full_name] = repo
          allFullNames.push(repo.full_name)
        }

        state.byFullName = byFullName
        state.allFullNames = allFullNames
        state.lastFetchedAt = Date.now()
        persistCache(state)
      })
      .addCase(fetchInitialRepos.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Failed to fetch repositories'
      })
      .addCase(fetchRepoByFullName.fulfilled, (state, action) => {
        state.byFullName[action.payload.full_name] = action.payload
        if (!state.allFullNames.includes(action.payload.full_name)) {
          state.allFullNames.unshift(action.payload.full_name)
        }
        persistCache(state)
      })
  },
})

export const { setOrgFilter, setSearch } = reposSlice.actions
export default reposSlice.reducer

export function selectFilteredRepos(state: RootState): RepoEntity[] {
  const { org, search } = state.repos.filters
  const q = search.trim().toLowerCase()

  const items: RepoEntity[] = []
  for (const fullName of state.repos.allFullNames) {
    const repo = state.repos.byFullName[fullName]
    if (!repo) continue

    if (org !== 'all' && repo.org !== org) continue

    if (q) {
      const hay = `${repo.name} ${repo.full_name} ${repo.description ?? ''}`.toLowerCase()
      if (!hay.includes(q)) continue
    }

    items.push(repo)
  }

  return items
}
