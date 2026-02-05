import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type FavoritesState = {
  repoFullNames: Record<string, true>
}

const STORAGE_KEY = 'favoriteRepos'

function loadFavorites(): FavoritesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { repoFullNames: {} }
    const parsed = JSON.parse(raw) as { repoFullNames?: Record<string, true> } | string[]

    if (Array.isArray(parsed)) {
      const repoFullNames: Record<string, true> = {}
      for (const fullName of parsed) repoFullNames[fullName] = true
      return { repoFullNames }
    }

    return { repoFullNames: parsed.repoFullNames ?? {} }
  } catch {
    return { repoFullNames: {} }
  }
}

function persistFavorites(state: FavoritesState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

const initialState: FavoritesState = loadFavorites()

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<{ fullName: string }>) {
      const { fullName } = action.payload
      if (state.repoFullNames[fullName]) {
        delete state.repoFullNames[fullName]
      } else {
        state.repoFullNames[fullName] = true
      }
      persistFavorites(state)
    },
  },
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer
