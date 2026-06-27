import { Thermometer, Zap, ShieldCheck } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { motion } from 'framer-motion'

const features = [
  {
    Icon: Thermometer,
    title: 'Digital temperature control',
    body: 'Precision PID thermostat maintains ±0.1 °C accuracy throughout the incubation cycle — no manual guesswork, no fluctuations.',
  },
  {
    Icon: Zap,
    title: 'Fully automatic turning',
    body: 'Motorised egg-turning every 2 hours ensures uniform development without lifting the lid or disturbing humidity levels.',
  },
  {
    Icon: ShieldCheck,
    title: 'Built to last',
    body: 'ABS shell with stainless-steel internals. Every unit passes a 48-hour burn-in test before dispatch with a 1-year warranty.',
  },
]

export function FeaturesSection() {
  return (
    <section
      className="snap-section"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
        background: 'var(--color-bg)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <ScrollReveal className="mb-12" variant="up">
          <p className="eyebrow mb-6">Features</p>
          <h2
            className="section-headline"
            style={{ fontFamily: '"DM Serif Display", Georgia, serif', maxWidth: '540px' }}
          >
            Engineering that earns trust
          </h2>
        </ScrollReveal>

        {/* Cards — scale up with stagger */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={{
                hidden: { opacity: 0, scale: 0.94, y: 20 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0, 0, 1] } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.25, ease: 'easeOut' } }}
              className="h-full"
              style={{
                padding: 'var(--card-padding)',
                background: 'var(--color-surface)',
                borderRight: i < features.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                cursor: 'default',
              }}
            >
              <div
                className="flex items-center justify-center mb-8"
                style={{ width: '48px', height: '48px', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <f.Icon size={20} color="var(--color-text-secondary)" strokeWidth={1} />
              </div>
              <h3
                style={{
                  fontFamily: '"DM Sans", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '1rem',
                  color: 'var(--color-text-primary)',
                  marginBottom: '12px',
                  lineHeight: 1.3,
                }}
              >
                {f.title}
              </h3>
              <p className="body-text" style={{ fontSize: '0.9rem' }}>{f.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
