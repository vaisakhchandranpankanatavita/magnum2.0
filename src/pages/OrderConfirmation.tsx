import { Navigate, useLocation } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { Container } from '@/components/ui/Container'
import { LinkButton } from '@/components/ui/LinkButton'
import { formatPrice } from '@/utils/formatPrice'
import type { Order } from '@/types'

export default function OrderConfirmation() {
  const location = useLocation()
  const order = location.state?.order as Order | undefined

  if (!order) return <Navigate to="/" replace />

  return (
    <>
      <SEO
        title="Order Confirmed"
        description="Your order has been placed."
        canonicalPath="/order-confirmation"
        noindex
      />

      <Container className="py-12 lg:py-20">
        <div className="max-w-lg mx-auto text-center space-y-6">
          {/* Success icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div>
            <h1 className="font-display font-bold text-fluid-3xl text-neutral-800">Order Confirmed!</h1>
            <p className="text-neutral-500 mt-2">Thank you, {order.shipping.fullName}. We've received your order.</p>
          </div>

          {/* Order info */}
          <div className="bg-neutral-50 rounded-xl p-5 text-left space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Order ID</span>
              <span className="font-mono font-medium text-neutral-800">{order.id}</span>
            </div>
            {order.paymentId && (
              <div className="flex justify-between">
                <span className="text-neutral-500">Payment ID</span>
                <span className="font-mono font-medium text-neutral-800">{order.paymentId}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-neutral-500">Total Paid</span>
              <span className="font-bold text-neutral-800">{formatPrice(order.total)}</span>
            </div>
            <div className="border-t border-neutral-200 pt-3">
              <p className="text-neutral-500">Shipping to</p>
              <p className="font-medium text-neutral-800">{order.shipping.addressLine1}</p>
              <p className="text-neutral-600">{order.shipping.city}, {order.shipping.state} — {order.shipping.pincode}</p>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white border border-neutral-100 rounded-xl p-4 text-left space-y-3">
            {order.items.map(item => (
              <div key={item.productId} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-10 h-10 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 line-clamp-1">{item.name}</p>
                  <p className="text-xs text-neutral-500">Qty {item.quantity} × {formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-neutral-500">
            A confirmation will be sent to <strong>{order.shipping.email}</strong>. Our team will contact you for delivery details.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <LinkButton to="/products" variant="outline">
              Continue Shopping
            </LinkButton>
            <LinkButton to="/">
              Back to Home
            </LinkButton>
          </div>
        </div>
      </Container>
    </>
  )
}
