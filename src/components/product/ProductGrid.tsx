import { ProductCard } from './ProductCard'
import { Spinner } from '@/components/ui/Spinner'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  variant?: 'default' | 'compact'
}

export function ProductGrid({ products, isLoading = false, variant = 'default' }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-neutral-500 font-medium">No products found.</p>
        <p className="text-neutral-400 text-sm mt-1">Try adjusting your filters.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map(p => (
        <ProductCard key={p.id} product={p} variant={variant} />
      ))}
    </div>
  )
}
