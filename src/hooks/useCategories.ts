import { useQuery } from '@tanstack/react-query'
import { categories } from '@/data/categories'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => Promise.resolve(categories),
    staleTime: Infinity,
  })
}
