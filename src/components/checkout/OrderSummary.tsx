import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/utils/formatPrice'

const SHIPPING_THRESHOLD = 5000
const SHIPPING_COST = 299

export function OrderSummary() {
  const { state: { items }, subtotal } = useCart()
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + shipping

  return (
    <div className="bg-neutral-50 rounded-xl p-5 space-y-4">
      <h2 className="font-display font-bold text-xl text-neutral-800">Order Summary</h2>

      <ul className="space-y-3">
        {items.map(item => (
          <li key={item.productId} className="flex gap-3">
            <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-800 line-clamp-1">{item.name}</p>
              <p className="text-xs text-neutral-500">Qty: {item.quantity}</p>
            </div>
            <span className="text-sm font-semibold text-neutral-800 shrink-0">
              {formatPrice(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-neutral-200 pt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-600">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-600">Shipping</span>
          <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
            {shipping === 0 ? 'FREE' : formatPrice(shipping)}
          </span>
        </div>
        <div className="flex justify-between font-bold text-base border-t border-neutral-200 pt-2 mt-2">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  )
}
