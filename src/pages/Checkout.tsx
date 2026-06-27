import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { SEO } from '@/components/seo/SEO'
import { Container } from '@/components/ui/Container'
import { CheckoutForm } from '@/components/checkout/CheckoutForm'
import { OrderSummary } from '@/components/checkout/OrderSummary'
import { PaymentButton } from '@/components/checkout/PaymentButton'
import { useCart } from '@/context/CartContext'
import type { ShippingForm, Order } from '@/types'

const SHIPPING_THRESHOLD = 5000
const SHIPPING_COST = 299

export default function Checkout() {
  const { state: { items }, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [shippingData, setShippingData] = useState<ShippingForm | null>(null)

  if (items.length === 0) return <Navigate to="/cart" replace />

  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + shipping

  const handleFormSubmit = (values: ShippingForm) => {
    setShippingData(values)
  }

  const handlePaymentSuccess = (paymentId: string) => {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      items,
      shipping: shippingData!,
      subtotal,
      shippingCost: shipping,
      total,
      paymentId,
      status: 'paid',
      createdAt: new Date().toISOString(),
    }
    clearCart()
    navigate('/order-confirmation', { state: { order } })
  }

  return (
    <>
      <SEO
        title="Checkout"
        description="Complete your purchase."
        canonicalPath="/checkout"
        noindex
      />

      <Container className="py-8 lg:py-12 bg-bg min-h-screen">
        <h1 className="font-display font-bold text-fluid-3xl text-text-primary mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {!shippingData ? (
              <CheckoutForm onSubmit={handleFormSubmit} isSubmitting={false} />
            ) : (
              <div className="space-y-6">
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
                  <p className="text-sm font-medium text-primary">Shipping to: {shippingData.fullName}</p>
                  <p className="text-sm text-text-secondary">{shippingData.addressLine1}, {shippingData.city}, {shippingData.state} — {shippingData.pincode}</p>
                  <button
                    onClick={() => setShippingData(null)}
                    className="text-xs text-primary underline mt-1"
                  >
                    Edit address
                  </button>
                </div>

                <PaymentButton
                  shipping={shippingData}
                  amount={total}
                  onSuccess={handlePaymentSuccess}
                />
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <OrderSummary />
          </div>
        </div>
      </Container>
    </>
  )
}
