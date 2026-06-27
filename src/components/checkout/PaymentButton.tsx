import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { loadRazorpayScript, openRazorpayCheckout } from '@/utils/razorpay'
import type { ShippingForm } from '@/types'

interface PaymentButtonProps {
  shipping: ShippingForm
  amount: number
  onSuccess: (paymentId: string) => void
}

export function PaymentButton({ shipping, amount, onSuccess }: PaymentButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePay = async () => {
    setLoading(true)
    setError(null)

    const loaded = await loadRazorpayScript()
    if (!loaded) {
      setError('Failed to load payment gateway. Check your internet connection.')
      setLoading(false)
      return
    }

    openRazorpayCheckout({
      amount,
      customer: {
        name: shipping.fullName,
        email: shipping.email,
        contact: shipping.phone,
      },
      description: 'Magnum Innovations Order',
      onSuccess: (paymentId) => {
        setLoading(false)
        onSuccess(paymentId)
      },
      onFailure: () => {
        setLoading(false)
        setError('Payment was cancelled or failed. Please try again.')
      },
    })
  }

  return (
    <div className="space-y-2">
      <Button size="lg" className="w-full" onClick={handlePay} loading={loading}>
        {loading ? 'Opening Payment...' : `Pay ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount)}`}
      </Button>
      {error && (
        <p className="text-sm text-accent-orange text-center">{error}</p>
      )}
      <p className="text-xs text-text-muted text-center flex items-center justify-center gap-1">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        Secured by Razorpay
      </p>
    </div>
  )
}
