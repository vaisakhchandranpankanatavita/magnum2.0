import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { SEO } from '@/components/seo/SEO'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { useProducts, usePriceRange } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'
import { formatPrice } from '@/utils/formatPrice'
import { useCart } from '@/context/CartContext'
import { Link } from 'react-router-dom'
import type { CategorySlug, SortOption } from '@/types'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name A–Z' },
]

function ProductCard({ product }: { product: import('@/types').Product }) {
  const { addItem } = useCart()
  return (
    <article
      style={{
        background: 'var(--color-surface)',
        border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'border-color 0.2s ease, transform 0.2s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Image */}
      <Link to={`/products/${product.slug}`}>
        <div
          style={{
            aspectRatio: '4/3',
            background: 'var(--color-surface)',
            overflow: 'hidden',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="4" y="10" width="32" height="24" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              </svg>
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div>
          <p className="eyebrow mb-1">{product.categorySlug.replace(/-/g, ' ')}</p>
          <Link to={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
            <h3
              style={{
                fontFamily: '\"Space Grotesk\", system-ui, sans-serif',
                fontWeight: 400,
                fontSize: '1.1rem',
                color: 'var(--color-text-primary)',
                lineHeight: 1.25,
              }}
            >
              {product.name}
            </h3>
          </Link>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontWeight: 300, lineHeight: 1.65 }}>
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <span style={{ fontFamily: '\"Outfit\"', fontWeight: 300, fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textDecoration: 'line-through', marginLeft: '8px' }}>
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => addItem(product, 1)}
            className="btn-ghost"
            style={{ padding: '6px 14px', fontSize: '0.7rem' }}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add' : 'OOS'}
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
  const [priceRange] = useState({ min: absRange.min, max: absRange.max })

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
  const pageTitle = activeCategory ? `${activeCategory.name} | Magnum Innovations` : 'All Products | Magnum Innovations'

  return (
    <div className="page-enter" style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <SEO
        title={pageTitle}
        description={activeCategory?.description ?? 'Browse egg incubators, food dehydrators, and poultry equipment from Magnum Innovations, Kochi Kerala.'}
        canonicalPath={`/products${categoryParam ? `?category=${categoryParam}` : ''}`}
      />

      {/* Page hero */}
      <section style={{ padding: 'var(--section-padding) var(--container-px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <ScrollReveal>
            <p className="eyebrow mb-6">Products</p>
            <h1
              className="section-headline"
              style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif' }}
            >
              {activeCategory?.name ?? 'The full range'}
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter bar + grid */}
      <section style={{ padding: '48px var(--container-px) var(--section-padding)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          {/* Filters row */}
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <button
              onClick={() => setCategory(undefined)}
              className="btn-ghost"
              style={{
                padding: '6px 18px',
                fontSize: '0.75rem',
                ...(categoryParam === null ? { background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.3)' } : {}),
              }}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.slug}
                onClick={() => setCategory(cat.slug)}
                className="btn-ghost"
                style={{
                  padding: '6px 18px',
                  fontSize: '0.75rem',
                  ...(categoryParam === cat.slug ? { background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.3)' } : {}),
                }}
              >
                {cat.name}
              </button>
            ))}

            {/* Sort */}
            <div className="ml-auto">
              <select
                value={sortParam}
                onChange={e => setSort(e.target.value as SortOption)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'var(--color-text-secondary)',
                  padding: '6px 12px',
                  fontSize: '0.75rem',
                  fontFamily: '\"Outfit\", system-ui, sans-serif',
                  outline: 'none',
                  cursor: 'pointer',
                  minHeight: '44px',
                }}
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value} style={{ background: 'var(--color-surface)', color: 'var(--color-text-primary)' }}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <p className="eyebrow" style={{ textAlign: 'center', padding: '64px 0' }}>Loading…</p>
          ) : products.length === 0 ? (
            <p className="eyebrow" style={{ textAlign: 'center', padding: '64px 0' }}>No products found</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product, i) => (
                <ScrollReveal key={product.id} delay={i * 0.04} style={{ height: '100%' }}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
