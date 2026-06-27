import { Link } from 'react-router-dom'
import { ProductCard } from './ProductCard'
import type { Product } from '@/types'

interface RelatedProductsProps {
  products: Product[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null

  return (
    <section className="mt-14">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-fluid-2xl text-neutral-800">Related Products</h2>
        <Link to="/products" className="text-sm text-brand-600 hover:underline font-medium">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map(p => (
          <ProductCard key={p.id} product={p} variant="compact" />
        ))}
      </div>
    </section>
  )
}
