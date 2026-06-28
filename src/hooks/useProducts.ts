import { useQuery } from '@tanstack/react-query'
import type { Product, ProductFilters, SortOption } from '@/types'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'

// Fetch all products from the backend
export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${API_URL}/products`)
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()
}

export function useAllProducts() {
  return useQuery({
    queryKey: ['products', 'all'],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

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
  const { data: allProducts = [], isLoading, error } = useAllProducts()
  
  return {
    data: filterAndSort(allProducts, filters, sort),
    isLoading,
    error
  }
}

export function usePriceRange() {
  const { data: allProducts = [] } = useAllProducts()
  
  if (allProducts.length === 0) return { min: 0, max: 1000000 }
  
  const prices = allProducts.map(p => p.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}
