import type { Product } from '@/types'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${API_URL}/products`)
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()
}

export { API_URL }
