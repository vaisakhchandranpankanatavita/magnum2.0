export const required = (value: string): string | undefined =>
  value.trim() ? undefined : 'This field is required'

export const validEmail = (value: string): string | undefined =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'Enter a valid email address'

export const validPhone = (value: string): string | undefined =>
  /^[6-9]\d{9}$/.test(value.replace(/\s/g, ''))
    ? undefined
    : 'Enter a valid 10-digit Indian mobile number'

export const validPincode = (value: string): string | undefined =>
  /^\d{6}$/.test(value) ? undefined : 'Enter a valid 6-digit PIN code'

export function validateShippingForm(form: Record<string, string>) {
  const errors: Record<string, string> = {}

  const checks: Array<[string, (v: string) => string | undefined]> = [
    ['fullName', required],
    ['email', validEmail],
    ['phone', validPhone],
    ['addressLine1', required],
    ['city', required],
    ['state', required],
    ['pincode', validPincode],
  ]

  for (const [field, validate] of checks) {
    const err = validate(form[field] ?? '')
    if (err) errors[field] = err
  }

  return errors
}
