import type { Product } from '../types'
import ProductCard from './ProductCard'

type ProductGridProps = {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
  className?: string
}

const ProductGrid = ({
  products,
  favoriteIds,
  onToggleFavorite,
  className = '',
}: ProductGridProps) => {
  return (
    <div
      className={`product-grid ${className}`.trim()}
      data-testid="product-grid"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default ProductGrid
