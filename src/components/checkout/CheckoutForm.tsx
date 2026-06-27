import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { validateShippingForm } from '@/utils/validators'
import type { ShippingForm } from '@/types'

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu',
  'Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry',
]

const stateOptions = INDIAN_STATES.map(s => ({ value: s, label: s }))

interface CheckoutFormProps {
  onSubmit: (values: ShippingForm) => void
  isSubmitting?: boolean
}

const empty: ShippingForm = {
  fullName: '', email: '', phone: '', addressLine1: '', addressLine2: '',
  city: '', state: '', pincode: '', country: 'India',
}

export function CheckoutForm({ onSubmit, isSubmitting = false }: CheckoutFormProps) {
  const [form, setForm] = useState<ShippingForm>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingForm, string>>>({})

  const set = (field: keyof ShippingForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(err => ({ ...err, [field]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateShippingForm(form as unknown as Record<string, string>)
    if (Object.keys(errs).length > 0) {
      setErrors(errs as Partial<Record<keyof ShippingForm, string>>)
      return
    }
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="font-display font-bold text-xl text-text-primary">Shipping Details</h2>

      <Input label="Full Name" value={form.fullName} onChange={set('fullName')} error={errors.fullName} required placeholder="Rajesh Kumar" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} required placeholder="you@email.com" />
        <Input label="Phone" type="tel" value={form.phone} onChange={set('phone')} error={errors.phone} required placeholder="9876543210" />
      </div>
      <Input label="Address Line 1" value={form.addressLine1} onChange={set('addressLine1')} error={errors.addressLine1} required placeholder="House/Flat No., Street" />
      <Input label="Address Line 2" value={form.addressLine2 ?? ''} onChange={set('addressLine2')} placeholder="Landmark, Area (optional)" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="City" value={form.city} onChange={set('city')} error={errors.city} required placeholder="Kochi" />
        <Select
          label="State"
          value={form.state}
          onChange={set('state')}
          error={errors.state}
          options={stateOptions}
          placeholder="Select state"
          required
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="PIN Code" value={form.pincode} onChange={set('pincode')} error={errors.pincode} required placeholder="682021" maxLength={6} />
        <Input label="Country" value="India" disabled />
      </div>

      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        Continue to Payment
      </Button>
    </form>
  )
}
