import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { selectFavoriteIds } from '../features/favorites/favoritesSlice'
import { useAppSelector } from '../store/hooks'

type LayoutProps = {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const favoriteIds = useAppSelector(selectFavoriteIds)

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container nav">
          <NavLink to="/" className="brand">
            <span className="brand-mark">Z</span>
            <span>Product Dashboard</span>
          </NavLink>
          <nav className="nav-links" aria-label="Primary">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`.trim()
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`.trim()
              }
            >
              Favorites
              <span className="pill" aria-label="Favorites count">
                {favoriteIds.length}
              </span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container main-content">{children}</main>
    </div>
  )
}

export default Layout
