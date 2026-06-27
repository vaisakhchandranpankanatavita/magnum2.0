// NOTE: Razorpay Standard Checkout (client-only mode).
// Production deployments must add a backend to create orders and verify
// payment signatures via Razorpay's HMAC-SHA256 webhook.

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance
  }
}

interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description?: string
  image?: string
  prefill?: {
    name?: string
    email?: string
    contact?: string
  }
  theme?: { color?: string }
  handler: (response: RazorpayResponse) => void
  modal?: {
    ondismiss?: () => void
  }
}

interface RazorpayResponse {
  razorpay_payment_id: string
  razorpay_order_id?: string
  razorpay_signature?: string
}

interface RazorpayInstance {
  open: () => void
}

let scriptLoaded = false

export function loadRazorpayScript(): Promise<boolean> {
  if (scriptLoaded || window.Razorpay) {
    scriptLoaded = true
    return Promise.resolve(true)
  }

  return new Promise(resolve => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => {
      scriptLoaded = true
      resolve(true)
    }
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export interface CheckoutOptions {
  amount: number
  customer: { name: string; email: string; contact: string }
  description?: string
  onSuccess: (paymentId: string) => void
  onFailure: () => void
}

export function openRazorpayCheckout(opts: CheckoutOptions): void {
  const rzp = new window.Razorpay({
    key: import.meta.env.VITE_RAZORPAY_KEY_ID as string,
    amount: opts.amount * 100,
    currency: 'INR',
    name: 'Magnum Innovations',
    description: opts.description ?? 'Order Payment',
    image: '/favicon.svg',
    prefill: {
      name: opts.customer.name,
      email: opts.customer.email,
      contact: opts.customer.contact,
    },
    theme: { color: '#ed8413' },
    handler: (response) => {
      opts.onSuccess(response.razorpay_payment_id)
    },
    modal: {
      ondismiss: opts.onFailure,
    },
  })
  rzp.open()
}
