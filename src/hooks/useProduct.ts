import { useQuery } from '@tanstack/react-query'
import { products } from '@/data/products'

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => {
      const product = products.find(p => p.slug === slug) ?? null
      return Promise.resolve(product)
    },
    staleTime: Infinity,
  })
}

export function useRelatedProducts(categorySlug: string, excludeSlug: string, limit = 4) {
  return useQuery({
    queryKey: ['related-products', categorySlug, excludeSlug],
    queryFn: () => {
      const related = products
        .filter(p => p.categorySlug === categorySlug && p.slug !== excludeSlug)
        .slice(0, limit)
      return Promise.resolve(related)
    },
    staleTime: Infinity,
  })
}
