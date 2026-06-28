import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajesh K.',
    role: 'Poultry Farm Owner, Kerala',
    quote: 'The Magnum 500 completely changed our production. The hatch rate went from 75% to consistently over 92%. The build quality is exceptional.',
    rating: 5,
  },
  {
    name: 'Anjali Sharma',
    role: 'Food Processor, Pune',
    quote: 'We use the Magnum Spices Dryer running 24/7. It uses significantly less power than our old imported dryer, and the temperature control is dead accurate.',
    rating: 5,
  },
  {
    name: 'Varghese Thomas',
    role: 'Hatchery Manager, Tamil Nadu',
    quote: 'What impressed me most is the after-sales support. Directly dealing with the manufacturer in Kochi means zero downtime for spare parts.',
    rating: 5,
  },
  {
    name: 'Dr. Sreedhar Menon',
    role: 'Agriculture Scientist, ICAR',
    quote: 'We use the Magnum Freeze Dryer for our research samples. The precision control and build quality match imported units that cost three times as much.',
    rating: 5,
  },
]

export function TestimonialSection() {
  return (
    <section
      className="snap-section theme-dark text-text-primary"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
        background: 'linear-gradient(135deg, #1c1411 0%, #2B2B2B 50%, #1a1714 100%)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <ScrollReveal variant="up" className="text-center mb-16">
          <p className="eyebrow mb-4 text-primary font-bold tracking-widest uppercase">
            Testimonials
          </p>
          <h2
            className="section-headline text-text-primary mx-auto"
            style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif', maxWidth: '640px' }}
          >
            Don't just take our word for it.
          </h2>
        </ScrollReveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.25, 0, 0, 1] } },
              }}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
              className="bg-surface p-8 rounded-none shadow-sm border border-border hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={18} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-text-secondary text-[1.05rem] leading-relaxed italic mb-8">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-none bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-text-primary text-sm">{t.name}</h4>
                  <p className="text-[0.75rem] text-text-muted mt-0.5">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
