import { Container } from '@/components/ui/Container'
import { testimonials } from '@/data/testimonials'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <svg
          key={n}
          className={`w-4 h-4 ${n <= rating ? 'text-brand-500' : 'text-neutral-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <Container>
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-fluid-3xl text-neutral-800">What Our Customers Say</h2>
          <p className="text-neutral-500 mt-2 text-fluid-base">Real feedback from farmers across Kerala and India</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.id} className="bg-neutral-50 rounded-xl p-6 border border-neutral-100 flex flex-col">
              <StarRating rating={t.rating} />
              <p className="text-neutral-700 text-sm leading-relaxed mt-3 flex-1">"{t.text}"</p>
              <div className="mt-4 pt-4 border-t border-neutral-200">
                <p className="font-semibold text-neutral-800 text-sm">{t.name}</p>
                <p className="text-xs text-neutral-500">{t.role} · {t.location}</p>
                {t.product && (
                  <p className="text-xs text-brand-600 mt-1">{t.product}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
