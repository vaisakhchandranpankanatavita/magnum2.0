export type CategorySlug = 'egg-incubators' | 'food-dehydrators'

export interface Product {
  id: string
  slug: string
  name: string
  categorySlug: CategorySlug
  price: number
  compareAtPrice?: number
  images: string[]
  shortDescription: string
  description: string
  specs: Record<string, string>
  features: string[]
  inStock: boolean
  stockCount?: number
  rating?: number
  reviewCount?: number
  isFeatured?: boolean
  isNew?: boolean
}
