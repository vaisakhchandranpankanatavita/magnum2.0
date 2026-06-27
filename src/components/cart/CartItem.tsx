import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/utils/formatPrice'
import type { CartItem as CartItemType } from '@/types'

export function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <div
      className="flex gap-4 py-5"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Image */}
      <div
        style={{
          width: '64px',
          height: '64px',
          background: 'var(--color-surface)',
          border: '1px solid rgba(255,255,255,0.08)',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        {item.image && (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" style={{ opacity: 0.8 }} />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: '0.85rem', fontWeight: 300, color: 'var(--color-text-primary)', lineHeight: 1.3, marginBottom: '4px' }}>
          {item.name}
        </p>
        <p style={{ fontWeight: 300, fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '10px' }}>
          {formatPrice(item.price)}
        </p>

        <div className="flex items-center justify-between">
          {/* Qty stepper */}
          <div className="flex items-center" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              style={{ width: '28px', height: '28px', background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', fontSize: '0.9rem' }}
            >
              −
            </button>
            <span style={{ width: '28px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--color-text-primary)', fontWeight: 300 }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              style={{ width: '28px', height: '28px', background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', fontSize: '0.9rem' }}
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeItem(item.productId)}
            className="eyebrow min-h-[44px] px-2 flex items-center"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
