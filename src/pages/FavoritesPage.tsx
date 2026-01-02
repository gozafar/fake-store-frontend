import { useEffect } from 'react'
import InfoState from '../components/InfoState'
import ProductGrid from '../components/ProductGrid'
import {
  selectAllProducts,
  selectError,
  selectStatus,
  fetchProductsThunk,
} from '../features/products/productsSlice'
import {
  clearFavorites,
  selectFavoriteIds,
  toggleFavorite,
} from '../features/favorites/favoritesSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

const FavoritesPage = () => {
  const dispatch = useAppDispatch()
  const status = useAppSelector(selectStatus)
  const error = useAppSelector(selectError)
  const favoriteIds = useAppSelector(selectFavoriteIds)
  const products = useAppSelector(selectAllProducts)
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProductsThunk())
    }
  }, [dispatch, status])

  if (status === 'loading' && products.length === 0) {
    return <InfoState title="Loading favorites..." description="Fetching products" />
  }

  if (error) {
    return (
      <InfoState
        title="Unable to load products"
        description={error}
        actionLabel="Retry"
        onAction={() => dispatch(fetchProductsThunk())}
      />
    )
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Favorites</h1>
          <p className="subtext">Your saved products</p>
        </div>
        <span className="pill">{favoriteIds.length} saved</span>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No favorites yet</h3>
          <p>Save products to quickly compare them here.</p>
        </div>
      ) : (
        <ProductGrid
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
          className={`favorites-grid ${
            favoriteProducts.length === 1 ? 'favorites-grid--single' : ''
          } ${favoriteProducts.length > 1 && favoriteProducts.length < 4 ? 'favorites-grid--centered' : ''}`.trim()}
        />
      )}

      {favoriteProducts.length > 0 ? (
        <div className="status">
          <button
            type="button"
            className="button secondary"
            onClick={() => dispatch(clearFavorites())}
          >
            Remove all favorites
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default FavoritesPage
