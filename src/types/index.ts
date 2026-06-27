export type CategorySlug =
  | 'egg-incubators'
  | 'food-dehydrators'

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc'

export interface Category {
  id: string
  slug: CategorySlug
  name: string
  description: string
  image: string
}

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

export interface CartItem {
  productId: string
  slug: string
  name: string
  image: string
  price: number
  quantity: number
}

export interface CartState {
  items: CartItem[]
  isDrawerOpen: boolean
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'OPEN_DRAWER' }
  | { type: 'CLOSE_DRAWER' }
  | { type: 'HYDRATE'; payload: { items: CartItem[] } }

export interface ShippingForm {
  fullName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  pincode: string
  country: string
}

export interface Order {
  id: string
  items: CartItem[]
  shipping: ShippingForm
  subtotal: number
  shippingCost: number
  total: number
  paymentId?: string
  razorpayOrderId?: string
  status: 'pending' | 'paid' | 'failed'
  createdAt: string
}

export interface ProductFilters {
  categorySlug?: CategorySlug
  priceRange?: { min: number; max: number }
  searchQuery?: string
}

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  message: string
}
