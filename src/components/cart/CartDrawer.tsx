import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { CartItem } from './CartItem'
import { CartSummary } from './CartSummary'

export function CartDrawer() {
  const { state, closeDrawer, itemCount } = useCart()
  const { isDrawerOpen, items } = state

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isDrawerOpen])

  if (!isDrawerOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)' }} onClick={closeDrawer} aria-hidden />

      <div
        className="absolute top-0 right-0 h-full w-full max-w-sm flex flex-col"
        style={{ background: 'var(--color-surface)', borderLeft: '1px solid rgba(255,255,255,0.08)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between"
          style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p
            style={{
              fontFamily: '\"Outfit\", system-ui, sans-serif',
              fontSize: '0.8rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-text-primary)',
            }}
          >
            Cart {itemCount > 0 && `(${itemCount})`}
          </p>
          <button
            onClick={closeDrawer}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto" style={{ padding: '0 24px' }}>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-12">
              <svg className="w-12 h-12" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={1} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <p className="eyebrow">Cart is empty</p>
              <Link to="/products" onClick={closeDrawer} className="btn-ghost" style={{ fontSize: '0.7rem', padding: '6px 16px' }}>
                Browse products
              </Link>
            </div>
          ) : (
            <div style={{ paddingTop: '8px' }}>
              {items.map(item => <CartItem key={item.productId} item={item} />)}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '16px 24px 24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <CartSummary onCheckout={closeDrawer} />
            <Link
              to="/cart"
              onClick={closeDrawer}
              className="eyebrow"
              style={{ display: 'block', textAlign: 'center', marginTop: '12px', color: 'var(--color-text-muted)', textDecoration: 'none' }}
            >
              View full cart
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
