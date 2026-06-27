import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { sendContactEmail } from '@/utils/emailjs'
import { required, validEmail } from '@/utils/validators'
import type { ContactFormData } from '@/types'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const empty: ContactFormData = { name: '', email: '', phone: '', message: '' }

export function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(empty)
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (field: keyof ContactFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm(f => ({ ...f, [field]: e.target.value }))
      setErrors(err => ({ ...err, [field]: undefined }))
    }

  const validate = () => {
    const errs: Partial<ContactFormData> = {}
    const nameErr = required(form.name)
    if (nameErr) errs.name = nameErr
    const emailErr = validEmail(form.email)
    if (emailErr) errs.email = emailErr
    const msgErr = required(form.message)
    if (msgErr) errs.message = msgErr
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setStatus('submitting')
    try {
      await sendContactEmail(form)
      setStatus('success')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center space-y-3">
        <div className="text-4xl">✅</div>
        <h3 className="font-semibold text-green-800 text-lg">Message Sent!</h3>
        <p className="text-green-700 text-sm">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
        <button
          onClick={() => setStatus('idle')}
          className="text-sm text-green-600 underline mt-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Your Name" value={form.name} onChange={set('name')} error={errors.name} required placeholder="Rajesh Kumar" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} required placeholder="you@email.com" />
        <Input label="Phone" type="tel" value={form.phone ?? ''} onChange={set('phone')} placeholder="9876543210 (optional)" />
      </div>
      <Textarea label="Message" value={form.message} onChange={set('message')} error={errors.message} required placeholder="Tell us about your requirements..." rows={5} />

      {status === 'error' && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          Failed to send message. Please try again or call us directly.
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" loading={status === 'submitting'}>
        Send Message
      </Button>
    </form>
  )
}
