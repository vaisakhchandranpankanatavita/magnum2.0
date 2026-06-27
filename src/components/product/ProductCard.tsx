import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatPrice, formatDiscount } from '@/utils/formatPrice'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact'
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addItem, openDrawer } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, 1)
    openDrawer()
  }

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group bg-white rounded-xl border border-neutral-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-neutral-50 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && <Badge variant="blue">New</Badge>}
          {product.isFeatured && <Badge variant="brand">Best Seller</Badge>}
          {!product.inStock && <Badge variant="red">Out of Stock</Badge>}
        </div>
        {product.compareAtPrice && (
          <div className="absolute top-2 right-2">
            <Badge variant="green">{formatDiscount(product.compareAtPrice, product.price)}</Badge>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-neutral-400 uppercase tracking-wider mb-1">{product.categorySlug.replace(/-/g, ' ')}</p>
        <h3 className="font-semibold text-neutral-800 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-brand-600 transition-colors">
          {product.name}
        </h3>

        {variant === 'default' && (
          <p className="text-xs text-neutral-500 line-clamp-2 mb-3">{product.shortDescription}</p>
        )}

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            <span className="text-brand-500 text-xs">★</span>
            <span className="text-xs font-medium text-neutral-700">{product.rating}</span>
            {product.reviewCount && (
              <span className="text-xs text-neutral-400">({product.reviewCount})</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-2">
          <div>
            <span className="font-bold text-neutral-900 text-base">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-neutral-400 line-through ml-2">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>
          {product.inStock && (
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="shrink-0"
            >
              Add
            </Button>
          )}
        </div>
      </div>
    </Link>
  )
}
