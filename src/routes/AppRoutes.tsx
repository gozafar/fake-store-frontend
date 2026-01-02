import type { ReactElement } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import FavoritesPage from '../pages/FavoritesPage'
import ProductDetailPage from '../pages/ProductDetailPage'
import ProductListPage from '../pages/ProductListPage'

type AppRoute = {
  path: string
  element: ReactElement
}

export const appRoutes: AppRoute[] = [
  { path: '/', element: <ProductListPage /> },
  { path: '/products/:productId', element: <ProductDetailPage /> },
  { path: '/favorites', element: <FavoritesPage /> },
  { path: '/cart', element: <Navigate to="/favorites" replace /> },
  { path: '*', element: <Navigate to="/" replace /> },
]

export function AppRoutes() {
  return (
    <Routes>
      {appRoutes.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
    </Routes>
  )
}
