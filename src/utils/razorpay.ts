// Razorpay Integration with Backend Order Creation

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
  order_id?: string // Added order_id for backend integration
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
  onSuccess: (paymentId: string, orderId?: string) => void
  onFailure: () => void
}

export async function openRazorpayCheckout(opts: CheckoutOptions): Promise<void> {
  try {
    // 1. Create order on the backend
    const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'
    const res = await fetch(`${apiUrl}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: opts.amount })
    });
    
    if (!res.ok) throw new Error('Failed to create backend order');
    
    const order = await res.json();

    // 2. Initialize Razorpay with the order_id
    const rzp = new window.Razorpay({
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Magnum Innovations',
      description: opts.description ?? 'Order Payment (EMI Options Available)',
      order_id: order.id, // Securely ties the payment to the backend order
      image: '/favicon.svg',
      prefill: {
        name: opts.customer.name,
        email: opts.customer.email,
        contact: opts.customer.contact,
      },
      theme: { color: '#ed8413' },
      handler: (response) => {
        opts.onSuccess(response.razorpay_payment_id, response.razorpay_order_id)
      },
      modal: {
        ondismiss: opts.onFailure,
      },
    })
    
    rzp.open()
  } catch (err) {
    console.error('Checkout error:', err)
    opts.onFailure()
  }
}
