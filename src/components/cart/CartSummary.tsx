import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/utils/formatPrice'

const SHIPPING_THRESHOLD = 5000
const SHIPPING_COST = 299

interface CartSummaryProps {
  onCheckout?: () => void
  showCheckoutButton?: boolean
}

export function CartSummary({ onCheckout, showCheckoutButton = true }: CartSummaryProps) {
  const { subtotal } = useCart()
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + shipping

  return (
    <div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px', marginBottom: '16px' }}>
        <div className="flex justify-between mb-2">
          <span className="eyebrow">Subtotal</span>
          <span style={{ fontWeight: 300, fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="eyebrow">Shipping</span>
          <span style={{ fontWeight: 300, fontSize: '0.85rem', color: shipping === 0 ? 'rgba(100,200,100,0.8)' : 'var(--color-text-secondary)' }}>
            {shipping === 0 ? 'Free' : formatPrice(shipping)}
          </span>
        </div>
        {shipping > 0 && (
          <p className="eyebrow mt-1" style={{ color: 'rgba(255,200,80,0.6)' }}>
            Add {formatPrice(SHIPPING_THRESHOLD - subtotal)} more for free shipping
          </p>
        )}
        <div className="flex justify-between mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <span className="eyebrow">Total</span>
          <span style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>
            {formatPrice(total)}
          </span>
        </div>
      </div>

      {showCheckoutButton && (
        onCheckout ? (
          <button onClick={onCheckout} className="btn-ghost w-full" style={{ justifyContent: 'center' }}>
            <Link to="/checkout" onClick={onCheckout} style={{ color: 'inherit', textDecoration: 'none', width: '100%', textAlign: 'center' }}>
              Checkout →
            </Link>
          </button>
        ) : (
          <Link to="/checkout" className="btn-ghost" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            Checkout →
          </Link>
        )
      )}
    </div>
  )
}
