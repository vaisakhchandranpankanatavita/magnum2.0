import { Link } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { CartItem } from '@/components/cart/CartItem'
import { CartSummary } from '@/components/cart/CartSummary'
import { useCart } from '@/context/CartContext'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export default function Cart() {
  const { state: { items }, clearCart } = useCart()

  return (
    <div className="page-enter" style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <SEO
        title="Cart"
        description="Review your cart before checkout."
        canonicalPath="/cart"
        noindex
      />

      <section style={{ padding: 'var(--section-padding) var(--container-px)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <ScrollReveal>
            <p className="eyebrow mb-6">Cart</p>
            <h1
              className="section-headline"
              style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', marginBottom: '48px' }}
            >
              Your cart
            </h1>
          </ScrollReveal>

          {items.length === 0 ? (
            <ScrollReveal className="flex flex-col items-center justify-center py-24 gap-6">
              <svg className="w-12 h-12" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={1} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <p className="eyebrow">Your cart is empty</p>
              <Link to="/products" className="btn-ghost">Browse products</Link>
            </ScrollReveal>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Items list */}
              <div className="lg:col-span-2">
                <div style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'var(--color-surface)', padding: '0 24px' }}>
                  {items.map(item => <CartItem key={item.productId} item={item} />)}
                </div>
                <button
                  onClick={clearCart}
                  className="eyebrow mt-4"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                >
                  Clear cart
                </button>
              </div>

              {/* Summary */}
              <div>
                <div style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'var(--color-surface)', padding: '24px' }}>
                  <p className="eyebrow mb-5">Order summary</p>
                  <CartSummary />
                </div>
                <Link
                  to="/products"
                  className="eyebrow"
                  style={{ display: 'block', textAlign: 'center', marginTop: '16px', color: 'var(--color-text-muted)', textDecoration: 'none' }}
                >
                  ← Continue shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
