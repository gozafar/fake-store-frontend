import { Link } from 'react-router-dom'
import type { Product } from '../types'

type ProductCardProps = {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

const truncate = (text: string, limit = 120) => {
  if (text.length <= limit) return text
  return `${text.slice(0, limit)}…`
}

const ProductCard = ({ product, isFavorite, onToggleFavorite }: ProductCardProps) => {
  return (
    <article className="product-card" data-testid="product-card">
      <div className="card-media">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="stack">
        <span className="badge">{product.category}</span>
        <span className="price">${product.price.toFixed(2)}</span>
      </div>
      <h3 className="card-title">{product.title}</h3>
      <p className="muted">{truncate(product.description)}</p>
      <div className="card-actions">
        <Link className="button secondary" to={`/products/${product.id}`}>
          View details
        </Link>
        <button
          type="button"
          className={`favorite-toggle ${isFavorite ? 'active' : ''}`.trim()}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={() => onToggleFavorite(product.id)}
        >
          {isFavorite ? 'Favorited' : 'Favorite'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
