import { configureStore } from '@reduxjs/toolkit'

import favoritesReducer from './favoritesSlice'
import reposReducer from './reposSlice'

export const store = configureStore({
  reducer: {
    repos: reposReducer,
    favorites: favoritesReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
