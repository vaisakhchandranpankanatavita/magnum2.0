import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { useProduct, useRelatedProducts } from '@/hooks/useProduct'
import { useCart } from '@/context/CartContext'
import { formatPrice, formatDiscount } from '@/utils/formatPrice'
import { SITE_URL } from '@/utils/seo'

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '12px 0' }}
    >
      <p className="eyebrow" style={{ width: '180px', flexShrink: 0 }}>{label}</p>
      <p style={{ color: 'var(--color-text-secondary)', fontWeight: 300, fontSize: '0.9rem' }}>{value}</p>
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, isLoading } = useProduct(slug ?? '')
  const { data: related = [] } = useRelatedProducts(
    product?.categorySlug ?? '',
    slug ?? ''
  )
  const { addItem, openDrawer } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (isLoading) {
    return (
      <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p className="eyebrow">Loading…</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div style={{ background: 'var(--color-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
        <p className="eyebrow">Product not found</p>
        <Link to="/products" className="btn-ghost">Browse all products</Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem(product, qty)
    openDrawer()
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: product.images,
    sku: product.id,
    brand: { '@type': 'Brand', name: 'Magnum Innovations' },
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    ...(product.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount,
      },
    }),
  }

  return (
    <div className="page-enter" style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <SEO
        title={product.name}
        description={product.shortDescription}
        canonicalPath={`/products/${product.slug}`}
        image={product.images[0]}
        type="product"
        jsonLd={jsonLd}
      />

      {/* Breadcrumb */}
      <div style={{ padding: '20px var(--container-px)', borderBottom: '1px solid rgba(255,255,255,0.06)', maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <nav className="flex items-center gap-2 flex-wrap">
          {[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/products' },
            { label: product.categorySlug.replace(/-/g, ' '), to: `/products?category=${product.categorySlug}` },
          ].map((crumb, i) => (
            <span key={crumb.to} className="flex items-center gap-2">
              {i > 0 && <span style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem' }}>›</span>}
              <Link
                to={crumb.to}
                className="eyebrow"
                style={{ color: 'var(--color-text-muted)', textDecoration: 'none', textTransform: 'uppercase' }}
              >
                {crumb.label}
              </Link>
            </span>
          ))}
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem' }}>›</span>
          <span className="eyebrow" style={{ color: 'var(--color-text-secondary)' }}>{product.name}</span>
        </nav>
      </div>

      {/* Main product layout */}
      <section style={{ padding: 'var(--section-padding) var(--container-px)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
            {/* Left: image */}
            <ScrollReveal variant="left">
              <div
                style={{
                  aspectRatio: '4/3',
                  background: 'var(--color-surface)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {product.images[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    style={{ opacity: 0.75 }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                      <rect x="4" y="14" width="56" height="40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    </svg>
                  </div>
                )}
              </div>
              {/* Thumbnail strip */}
              {product.images.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {product.images.map((img, i) => (
                    <div
                      key={i}
                      style={{
                        width: '72px',
                        aspectRatio: '1',
                        background: 'var(--color-surface)',
                        border: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.08)',
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}
                    >
                      <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" style={{ opacity: 0.7 }} />
                    </div>
                  ))}
                </div>
              )}
            </ScrollReveal>

            {/* Right: info */}
            <ScrollReveal variant="right" delay={0.1}>
              <p className="eyebrow mb-4">{product.categorySlug.replace(/-/g, ' ')}</p>
              <h1
                style={{
                  fontFamily: '\"Space Grotesk\", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text-primary)',
                  marginBottom: '24px',
                }}
              >
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-8">
                <span
                  style={{
                    fontFamily: '\"Outfit\"',
                    fontWeight: 300,
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    color: 'var(--color-text-primary)',
                    lineHeight: 1,
                  }}
                >
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', textDecoration: 'line-through', fontWeight: 300 }}>
                      {formatPrice(product.compareAtPrice)}
                    </span>
                    <span className="eyebrow" style={{ color: 'rgba(100,200,100,0.8)' }}>
                      {formatDiscount(product.compareAtPrice, product.price)}
                    </span>
                  </>
                )}
              </div>

              {/* Spec tags */}
              {Object.entries(product.specs).slice(0, 4).map(([k, v]) => (
                <div key={k} className="flex items-center gap-2 mb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
                  <span className="eyebrow" style={{ width: '140px', flexShrink: 0 }}>{k}</span>
                  <span style={{ color: 'var(--color-text-secondary)', fontWeight: 300, fontSize: '0.85rem' }}>{v}</span>
                </div>
              ))}

              {/* Short description */}
              <p className="body-text mt-6 mb-8">{product.shortDescription}</p>

              {/* Qty + add */}
              {product.inStock ? (
                <div className="flex gap-4 items-center">
                  {/* Qty stepper */}
                  <div className="flex items-center" style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
                    <button
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      style={{ width: '44px', height: '44px', background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', fontSize: '1.2rem' }}
                    >
                      −
                    </button>
                    <span style={{ width: '40px', textAlign: 'center', color: 'var(--color-text-primary)', fontWeight: 300 }}>{qty}</span>
                    <button
                      onClick={() => setQty(q => Math.min(product.stockCount ?? 99, q + 1))}
                      style={{ width: '44px', height: '44px', background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', fontSize: '1.2rem' }}
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="btn-ghost"
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    {added ? '✓ Added to cart' : 'Add to cart'}
                  </button>
                </div>
              ) : (
                <button className="btn-ghost w-full" disabled>Out of stock</button>
              )}

              {product.stockCount && product.stockCount < 10 && product.inStock && (
                <p className="eyebrow mt-4" style={{ color: 'rgba(255,160,80,0.8)' }}>
                  Only {product.stockCount} left
                </p>
              )}
            </ScrollReveal>
          </div>

          {/* Description + full specs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20" style={{ marginTop: '80px', paddingTop: '64px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <ScrollReveal variant="left">
              <p className="eyebrow mb-6">Description</p>
              <p className="body-text whitespace-pre-line">{product.description}</p>

              {product.features.length > 0 && (
                <div className="mt-8">
                  <p className="eyebrow mb-4">Key features</p>
                  <ul className="flex flex-col gap-3">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span style={{ color: 'var(--color-text-muted)', marginTop: '2px', flexShrink: 0 }}>—</span>
                        <span className="body-text" style={{ fontSize: '0.9rem' }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </ScrollReveal>

            <ScrollReveal variant="right" delay={0.1}>
              <p className="eyebrow mb-6">Specifications</p>
              <div>
                {Object.entries(product.specs).map(([k, v]) => (
                  <Spec key={k} label={k} value={v} />
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div style={{ marginTop: '80px', paddingTop: '64px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <ScrollReveal>
                <p className="eyebrow mb-8">Related products</p>
                <div className="flex gap-0 overflow-x-auto" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                  {related.map(rel => (
                    <Link
                      key={rel.slug}
                      to={`/products/${rel.slug}`}
                      style={{
                        textDecoration: 'none',
                        flexShrink: 0,
                        width: '260px',
                        background: 'var(--color-surface)',
                        borderRight: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div style={{ aspectRatio: '4/3', background: 'var(--color-surface)', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                        {rel.images[0] && (
                          <img src={rel.images[0]} alt={rel.name} className="w-full h-full object-cover" style={{ opacity: 0.7 }} loading="lazy" />
                        )}
                      </div>
                      <div style={{ padding: '20px 20px 24px' }}>
                        <p className="eyebrow mb-1">{rel.categorySlug.replace(/-/g, ' ')}</p>
                        <p style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: '1rem', color: 'var(--color-text-primary)', lineHeight: 1.2, marginBottom: '8px' }}>
                          {rel.name}
                        </p>
                        <p style={{ fontWeight: 300, color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                          {formatPrice(rel.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
