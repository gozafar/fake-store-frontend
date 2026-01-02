import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import InfoState from '../components/InfoState'
import {
  fetchProductByIdThunk,
  selectDetailError,
  selectDetailStatus,
  selectProductById,
} from '../features/products/productsSlice'
import {
  selectIsFavorite,
  toggleFavorite,
} from '../features/favorites/favoritesSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

const ProductDetailPage = () => {
  const params = useParams()
  const productId = Number(params.productId)
  const dispatch = useAppDispatch()

  const product = useAppSelector((state) =>
    Number.isNaN(productId) ? undefined : selectProductById(state, productId),
  )
  const isFavorite = useAppSelector((state) =>
    Number.isNaN(productId) ? false : selectIsFavorite(state, productId),
  )
  const detailStatus = useAppSelector(selectDetailStatus)
  const detailError = useAppSelector(selectDetailError)

  useEffect(() => {
    if (!Number.isNaN(productId)) {
      dispatch(fetchProductByIdThunk(productId))
    }
  }, [dispatch, productId])

  if (Number.isNaN(productId)) {
    return (
      <InfoState
        title="Product not found"
        description="The product you are looking for does not exist."
        actionLabel="Back to products"
        onAction={() => window.history.back()}
      />
    )
  }

  if (detailStatus === 'loading' && !product) {
    return <InfoState title="Loading product..." description="Fetching product details" />
  }

  if (detailError) {
    return (
      <InfoState
        title="Could not load this product"
        description={detailError}
        actionLabel="Retry"
        onAction={() => dispatch(fetchProductByIdThunk(productId))}
      />
    )
  }

  if (!product) {
    return <InfoState title="No product data" description="Please try again later." />
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="subtext">
            <Link to="/">Products</Link> / {product.category}
          </p>
          <h1>{product.title}</h1>
        </div>
        <span className="pill">${product.price.toFixed(2)}</span>
      </div>

      <div className="detail-layout">
        <div className="detail-media">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-content panel">
          <div className="stack">
            <span className="badge">{product.category}</span>
            {product.rating ? (
              <span className="rating" aria-label="Product rating">
                ★ {product.rating.rate.toFixed(1)} ({product.rating.count})
              </span>
            ) : null}
          </div>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <div className="stack">
            <span className="chip price">Price: ${product.price.toFixed(2)}</span>
            <span className="chip">ID: {product.id}</span>
          </div>
          <div className="stack" style={{ marginTop: 12 }}>
            <button
              type="button"
              className={`favorite-toggle ${isFavorite ? 'active' : ''}`.trim()}
              aria-pressed={isFavorite}
              onClick={() => dispatch(toggleFavorite(product.id))}
            >
              {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            </button>
            <Link className="button secondary" to="/">
              Back to products
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
