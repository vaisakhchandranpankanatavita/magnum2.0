import { useState } from 'react'
import { SEO } from '@/components/seo/SEO'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { sendContactEmail } from '@/utils/emailjs'
import { required, validEmail } from '@/utils/validators'
import type { ContactFormData } from '@/types'

type Status = 'idle' | 'submitting' | 'success' | 'error'
const empty: ContactFormData = { name: '', email: '', phone: '', message: '' }

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(255,255,255,0.2)',
  color: 'var(--color-text-primary)',
  fontFamily: '\"Outfit\", system-ui, sans-serif',
  fontWeight: 300,
  fontSize: '1rem',
  padding: '12px 0',
  outline: 'none',
  transition: 'border-bottom-color 0.2s ease',
}

function Field({
  label, value, onChange, type = 'text', error, multiline,
}: {
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  type?: string
  error?: string
  multiline?: boolean
}) {
  const commonProps = {
    value,
    onChange,
    style: inputStyle,
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.6)'
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.currentTarget.style.borderBottomColor = 'rgba(255,255,255,0.2)'
    },
  }

  return (
    <div style={{ marginBottom: '36px' }}>
      <p className="eyebrow mb-3">{label}</p>
      {multiline ? (
        <textarea {...commonProps} rows={4} style={{ ...inputStyle, resize: 'none' }} />
      ) : (
        <input type={type} {...commonProps} />
      )}
      {error && <p style={{ fontSize: '0.75rem', color: 'rgba(255,100,100,0.8)', marginTop: '6px', fontWeight: 300 }}>{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>(empty)
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (field: keyof ContactFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm(f => ({ ...f, [field]: e.target.value }))
      setErrors(err => ({ ...err, [field]: undefined }))
    }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Partial<ContactFormData> = {}
    const nameErr = required(form.name)
    if (nameErr) errs.name = nameErr
    const emailErr = validEmail(form.email)
    if (emailErr) errs.email = emailErr
    const msgErr = required(form.message)
    if (msgErr) errs.message = msgErr
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('submitting')
    try {
      await sendContactEmail(form)
      setStatus('success')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="page-enter" style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <SEO
        title="Contact Magnum Innovations — Kochi, Kerala"
        description="Get in touch with Magnum Innovations, Kochi. Call, WhatsApp, or email us for product enquiries, bulk orders, and technical support."
        canonicalPath="/contact"
      />

      <section style={{ padding: 'var(--section-padding) var(--container-px)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left: headline + contact info */}
            <ScrollReveal>
              <p className="eyebrow mb-6">Contact</p>
              <h1
                className="section-headline"
                style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', marginBottom: '40px' }}
              >
                Talk to us
              </h1>

              <div className="flex flex-col gap-8">
                {[
                  { label: 'Phone', value: '+91 98765 43210' },
                  { label: 'WhatsApp', value: '+91 80482 70370', href: 'https://wa.me/918048270370' },
                  { label: 'Email', value: 'info@magnuminnovations.co.in', href: 'mailto:info@magnuminnovations.co.in' },
                  { label: 'Address', value: 'Industrial Estate, Kochi, Kerala — 682 021' },
                  { label: 'Hours', value: 'Mon – Sat · 9 AM – 6 PM IST' },
                ].map(item => (
                  <div key={item.label}>
                    <p className="eyebrow mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('https') ? '_blank' : undefined}
                        rel={item.href.startsWith('https') ? 'noopener noreferrer' : undefined}
                        style={{ color: 'var(--color-text-secondary)', fontWeight: 300, fontSize: '1rem', textDecoration: 'none' }}
                        className="hover:!text-[var(--color-text-primary)]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p style={{ color: 'var(--color-text-secondary)', fontWeight: 300, fontSize: '1rem' }}>{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Right: form */}
            <ScrollReveal delay={0.15}>
              {status === 'success' ? (
                <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '48px 40px' }}>
                  <p className="eyebrow mb-4">Message sent</p>
                  <p className="body-text">Thanks for reaching out. We'll get back to you within one business day.</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-ghost mt-8"
                    style={{ fontSize: '0.75rem' }}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <Field label="Name" value={form.name} onChange={set('name')} error={errors.name} />
                  <Field label="Email" value={form.email} onChange={set('email')} type="email" error={errors.email} />
                  <Field label="Phone (optional)" value={form.phone ?? ''} onChange={set('phone')} type="tel" />
                  <Field label="Message" value={form.message} onChange={set('message')} error={errors.message} multiline />

                  {status === 'error' && (
                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,100,100,0.8)', marginBottom: '16px', fontWeight: 300 }}>
                      Something went wrong. Please try again or email us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-ghost w-full"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
