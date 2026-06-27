# Test Payment

Switches Razorpay to test mode and logs test card details to the browser console for manual payment testing.

## Steps

### 1. Verify test key is configured
Check `.env` for `VITE_RAZORPAY_KEY_ID`. Confirm it starts with `rzp_test_`. If it starts with `rzp_live_`, warn the user and stop — do not proceed.

### 2. Add console output to PaymentButton
In `src/components/checkout/PaymentButton.tsx`, temporarily add the following before `openRazorpayCheckout(...)` is called:

```ts
if (import.meta.env.DEV) {
  console.group('🧪 Razorpay Test Mode')
  console.log('Key in use:', import.meta.env.VITE_RAZORPAY_KEY_ID)
  console.log('Amount (INR):', opts.amount)
  console.table([
    { Card: '4111 1111 1111 1111', Type: 'Visa', CVV: 'any 3 digits', Expiry: 'any future date', Result: 'Success' },
    { Card: '5267 3181 8797 5449', Type: 'Mastercard', CVV: 'any 3 digits', Expiry: 'any future date', Result: 'Success' },
    { Card: '4000 0000 0000 0002', Type: 'Visa', CVV: 'any 3 digits', Expiry: 'any future date', Result: 'Decline' },
  ])
  console.log('UPI (test): success@razorpay')
  console.log('Netbanking: use any test bank, any credentials')
  console.groupEnd()
}
```

### 3. Add a visible test badge in dev mode
In `src/components/checkout/PaymentButton.tsx`, render this above the pay button when `import.meta.env.DEV` is true:

```tsx
{import.meta.env.DEV && (
  <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 text-xs text-yellow-800 mb-3">
    <strong>TEST MODE</strong> — Use card <code>4111 1111 1111 1111</code>, any CVV/expiry.
    Check browser console for full test card list.
  </div>
)}
```

### 4. Remind the user
After making the changes:
- The console log only runs in `DEV` mode — it will never appear in production builds.
- Never log `VITE_RAZORPAY_KEY_ID` in production. The guard `import.meta.env.DEV` ensures this.
- To restore: run `/review` to confirm no stray console.logs remain before deploying.
- Razorpay test mode does not charge real cards. All test transactions appear in the Razorpay test dashboard.
