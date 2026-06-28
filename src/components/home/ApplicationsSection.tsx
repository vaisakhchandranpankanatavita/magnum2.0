import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const applications = [
  {
    title: 'Commercial Hatcheries',
    desc: 'Ensuring 95%+ hatch rates for poultry, quail, and exotic birds.',
    image: '/images/ig_post_DZsrk3iEjgP.jpg',
  },
  {
    title: 'Food Processing & Spices',
    desc: 'Perfect dehydration of turmeric, chilies, fruits, and meats.',
    image: '/images/ig_post_DZ3Fc0_SWCg.jpg',
  },
]

export function ApplicationsSection() {
  return (
    <section
      className=""
      style={{
        padding: 'var(--section-padding) var(--container-px) calc(var(--section-padding) / 2)',
        borderTop: '1px solid var(--color-border-subtle)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <ScrollReveal variant="up" className="text-center mb-16">
          <p className="eyebrow mb-4 text-primary font-bold tracking-widest uppercase">
            Built For Industry
          </p>
          <h2
            className="section-headline text-text-primary mx-auto"
            style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif', maxWidth: '600px' }}
          >
            Applications that demand perfection.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {applications.map((app, i) => (
            <ScrollReveal key={i} variant={i === 0 ? 'left' : 'right'} delay={i * 0.1}>
              <div className="relative group overflow-hidden rounded-none h-[400px] bg-surface border border-border shadow-md">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                <motion.img
                  src={app.image}
                  alt={app.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
                
                {/* Text overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                  <h3
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif' }}
                  >
                    {app.title}
                  </h3>
                  <p className="text-white/80 max-w-sm leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
