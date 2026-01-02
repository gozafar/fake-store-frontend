import { useEffect } from 'react'
import InfoState from '../components/InfoState'
import ProductGrid from '../components/ProductGrid'
import SearchFilterBar from '../components/SearchFilterBar'
import {
  selectCategories,
  selectError,
  selectFilteredProducts,
  selectFilters,
  selectStatus,
  setCategory,
  setSearch,
  setSort,
  fetchProductsThunk,
} from '../features/products/productsSlice'
import {
  selectFavoriteIds,
  toggleFavorite,
} from '../features/favorites/favoritesSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

const ProductListPage = () => {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectFilteredProducts)
  const categories = useAppSelector(selectCategories)
  const filters = useAppSelector(selectFilters)
  const status = useAppSelector(selectStatus)
  const error = useAppSelector(selectError)
  const favoriteIds = useAppSelector(selectFavoriteIds)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProductsThunk())
    }
  }, [status, dispatch])

  const handleToggleFavorite = (id: number) => dispatch(toggleFavorite(id))

  const showEmptyState = status === 'succeeded' && products.length === 0
  const gridClass =
    `products-grid ${
      products.length === 1
        ? 'products-grid--single'
        : products.length > 1 && products.length < 4
          ? 'products-grid--centered'
          : ''
    }`.trim()

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Products</h1>
          <p className="subtext">Search, filter, and save products to favorites</p>
        </div>
        <span className="pill">{products.length} items</span>
      </div>

      <SearchFilterBar
        search={filters.search}
        category={filters.category}
        categories={categories}
        sort={filters.sort}
        onSearchChange={(value) => dispatch(setSearch(value))}
        onCategoryChange={(value) => dispatch(setCategory(value))}
        onSortChange={(value) => dispatch(setSort(value))}
      />

      {status === 'loading' && products.length === 0 ? (
        <InfoState title="Loading products..." description="Fetching products from the API" />
      ) : null}

      {error ? (
        <InfoState
          title="Could not load products"
          description={error}
          actionLabel="Retry"
          onAction={() => dispatch(fetchProductsThunk())}
        />
      ) : null}

      {showEmptyState ? (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <ProductGrid
          products={products}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          className={gridClass}
        />
      )}
    </div>
  )
}

export default ProductListPage
