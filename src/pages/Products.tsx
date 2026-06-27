import { useSearchParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SEO } from '@/components/seo/SEO'
import { useProducts, usePriceRange } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { formatPrice } from '@/utils/formatPrice'
import { useCart } from '@/context/CartContext'
import type { CategorySlug, SortOption, Product } from '@/types'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name A–Z' },
]

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  
  return (
    <article className="group flex flex-col h-full bg-white border border-gray-200 hover:border-gray-900 transition-colors duration-300">
      {/* Image */}
      <Link to={`/products/${product.slug}`} className="block relative aspect-square bg-gray-50 overflow-hidden border-b border-gray-100">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">No Image</div>
        )}
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-black text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1">New</span>
          )}
          {!product.inStock && (
            <span className="bg-red-600 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1">Sold Out</span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <p className="text-gray-500 text-xs uppercase tracking-widest font-medium mb-1">{product.categorySlug.replace(/-/g, ' ')}</p>
          <Link to={`/products/${product.slug}`}>
            <h3 className="text-gray-900 font-medium text-lg leading-tight hover:underline underline-offset-4 decoration-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            {product.compareAtPrice && (
              <span className="text-gray-400 text-xs line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
            <span className="text-black font-semibold text-lg">{formatPrice(product.price)}</span>
          </div>
          
          <button
            onClick={() => addItem(product, 1)}
            disabled={!product.inStock}
            className="bg-black text-white hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 text-sm font-medium px-5 py-2.5 transition-colors"
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const absRange = usePriceRange()
  
  const categoryParam = searchParams.get('category') as CategorySlug | null
  const sortParam = (searchParams.get('sort') as SortOption) ?? 'featured'
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 })
  const [showLoader, setShowLoader] = useState(true)

  // Hide loader after a longer delay for the futuristic effect
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  // Set initial price range once absRange is loaded
  useState(() => {
    if (absRange.max > 0 && priceRange.max === 1000000) {
      setPriceRange({ min: absRange.min, max: absRange.max })
    }
  })

  const { data: products = [], isLoading } = useProducts(
    { categorySlug: categoryParam ?? undefined, priceRange },
    sortParam
  )
  const { data: categories = [] } = useCategories()

  const setCategory = (slug?: CategorySlug) => {
    const p = new URLSearchParams(searchParams)
    if (slug) p.set('category', slug)
    else p.delete('category')
    setSearchParams(p)
  }

  const setSort = (sort: SortOption) => {
    const p = new URLSearchParams(searchParams)
    p.set('sort', sort)
    setSearchParams(p)
  }

  const activeCategory = categories.find(c => c.slug === categoryParam)
  const pageTitle = activeCategory ? `${activeCategory.name} | Shop Magnum` : 'Shop All Products | Magnum'

  return (
    <div className="bg-white min-h-screen relative">
      <AnimatePresence>
        {showLoader && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
          >
            {/* Minimal Futuristic Background Animations */}
            <div className="absolute inset-0 opacity-20" style={{
              backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} />
            
            <motion.div 
              className="absolute top-0 left-0 right-0 h-1 bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.5)]"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 3, ease: 'linear', repeat: Infinity }}
            />

            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
              className="relative z-10 text-center px-4 flex flex-col items-center"
            >
              <div className="w-12 h-12 mb-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-[0.2em] uppercase mb-4">
                Initializing Shop
              </h2>
              <p className="text-gray-400 text-sm md:text-base tracking-widest uppercase font-medium max-w-md mx-auto mb-10">
                Establishing secure connection to Magnum Innovations catalog...
              </p>

              <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest font-bold">
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.996 22L1 12.095V2h10.996L23 11.905 11.996 22z" />
                </svg>
                <span>Secured & Powered by Razorpay</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SEO
        title={pageTitle}
        description={activeCategory?.description ?? 'Browse our complete catalog of industrial drying machines and incubators.'}
        canonicalPath={`/products${categoryParam ? `?category=${categoryParam}` : ''}`}
      />

      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-200 pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex gap-2 text-sm text-gray-500 mb-4 font-medium">
            <Link to="/" className="hover:text-black">Home</Link>
            <span>/</span>
            <span className="text-black">Shop</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-black tracking-tight">
            {activeCategory?.name ?? 'All Products'}
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl text-lg">
            {activeCategory?.description ?? 'Discover our premium range of commercial and residential incubators and dehydrators, engineered for absolute precision.'}
          </p>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-32 space-y-10">
            
            {/* Categories */}
            <div>
              <h3 className="text-black font-bold uppercase tracking-widest text-sm mb-4">Categories</h3>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => setCategory(undefined)}
                    className={`text-sm hover:text-black transition-colors ${!categoryParam ? 'text-black font-semibold' : 'text-gray-500'}`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map(cat => (
                  <li key={cat.slug}>
                    <button 
                      onClick={() => setCategory(cat.slug)}
                      className={`text-sm hover:text-black transition-colors ${categoryParam === cat.slug ? 'text-black font-semibold' : 'text-gray-500'}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter (Simple range) */}
            <div>
              <h3 className="text-black font-bold uppercase tracking-widest text-sm mb-4">Max Price</h3>
              <input 
                type="range" 
                min={absRange.min} 
                max={absRange.max} 
                step="1000"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                className="w-full accent-black cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                <span>{formatPrice(absRange.min)}</span>
                <span>{formatPrice(priceRange.max)}</span>
              </div>
            </div>

          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="flex-1">
          {/* Top Bar (Sort) */}
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
            <span className="text-sm text-gray-500 font-medium">{products.length} Products</span>
            
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-500 font-medium">Sort by:</label>
              <select
                value={sortParam}
                onChange={e => setSort(e.target.value as SortOption)}
                className="bg-transparent border border-gray-300 text-black text-sm font-medium py-2 px-4 focus:ring-0 focus:border-black outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="h-64 flex items-center justify-center text-gray-400">Loading catalog...</div>
          ) : products.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-gray-500">
              <p className="text-lg mb-2">No products found matching your filters.</p>
              <button onClick={() => { setCategory(undefined); setPriceRange({ min: 0, max: 1000000 }) }} className="text-black underline font-medium">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  )
}
