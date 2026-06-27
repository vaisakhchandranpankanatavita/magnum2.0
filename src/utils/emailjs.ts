import emailjs from '@emailjs/browser'
import type { ContactFormData } from '@/types'

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
    {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone ?? 'Not provided',
      message: data.message,
      to_name: 'Magnum Innovations',
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string
  )
}
