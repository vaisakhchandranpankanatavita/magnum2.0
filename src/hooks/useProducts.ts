import { useQuery } from '@tanstack/react-query'
import { products } from '@/data/products'
import type { Product, ProductFilters, SortOption } from '@/types'

function filterAndSort(
  all: Product[],
  filters: ProductFilters,
  sort: SortOption
): Product[] {
  let result = [...all]

  if (filters.categorySlug) {
    result = result.filter(p => p.categorySlug === filters.categorySlug)
  }

  if (filters.priceRange) {
    const { min, max } = filters.priceRange
    result = result.filter(p => p.price >= min && p.price <= max)
  }

  if (filters.searchQuery) {
    const q = filters.searchQuery.toLowerCase()
    result = result.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    )
  }

  switch (sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'name-asc':
      result.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'featured':
    default:
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
  }

  return result
}

export function useProducts(filters: ProductFilters = {}, sort: SortOption = 'featured') {
  return useQuery({
    queryKey: ['products', filters, sort],
    queryFn: () => Promise.resolve(filterAndSort(products, filters, sort)),
    staleTime: Infinity,
  })
}

export function usePriceRange() {
  const prices = products.map(p => p.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}
