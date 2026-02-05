import { Route, Routes } from 'react-router-dom'

import FavoritesPage from '../pages/favorites/FavoritesPage'
import RepoDetailPage from '../pages/repoDetail/RepoDetailPage'
import RepoListPage from '../pages/repos/RepoListPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RepoListPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/repo/:owner/:name" element={<RepoDetailPage />} />
    </Routes>
  )
}
