import { Thermometer, Zap, ShieldCheck, Leaf } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { motion } from 'framer-motion'

const features = [
  {
    Icon: Thermometer,
    title: 'Digital temperature control',
    body: 'Precision PID thermostat maintains ±0.1 °C accuracy throughout the incubation cycle — no manual guesswork, no fluctuations.',
    colorClass: 'text-accent-cyan',
    bgClass: 'bg-accent-cyan/10',
  },
  {
    Icon: Zap,
    title: 'Fully automatic turning',
    body: 'Motorised egg-turning every 2 hours ensures uniform development without lifting the lid or disturbing humidity levels.',
    colorClass: 'text-accent-purple',
    bgClass: 'bg-accent-purple/10',
  },
  {
    Icon: ShieldCheck,
    title: 'Built to last',
    body: 'High-grade ABS shell with rust-proof stainless-steel internals. Every unit passes a rigorous 48-hour burn-in test before dispatch, backed by our comprehensive 1-year warranty.',
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    Icon: Leaf,
    title: 'Energy efficient',
    body: 'Advanced insulation and smart power routing ensures minimum electricity consumption, making it highly cost-effective for 24/7 operation.',
    colorClass: 'text-accent-emerald',
    bgClass: 'bg-accent-emerald/10',
  }
]

export function FeaturesSection() {
  return (
    <section
      className="snap-section bg-bg"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <ScrollReveal className="mb-12" variant="up">
          <p className="eyebrow mb-6 text-primary font-bold tracking-widest">WHY MAGNUM?</p>
          <h2
            className="section-headline text-transparent bg-clip-text bg-gradient-to-br from-text-primary to-accent-cyan"
            style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif', maxWidth: '540px' }}
          >
            Engineering that earns your trust.
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl text-lg">
            We don't just assemble parts; we engineer complete solutions. Our equipment is designed to eliminate guesswork, ensuring maximum hatch rates and perfect dehydration every single time.
          </p>
        </ScrollReveal>

        {/* Cards — scale up with stagger */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={{
                hidden: { opacity: 0, scale: 0.94, y: 20 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0, 0, 1] } },
              }}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
              className="h-full bg-surface rounded-2xl p-8 border border-border hover:border-primary/40 transition-all cursor-default"
            >
              <div
                className={`flex items-center justify-center mb-6 rounded-full ${f.bgClass} ${f.colorClass}`}
                style={{ width: '56px', height: '56px' }}
              >
                <f.Icon size={28} strokeWidth={1.5} />
              </div>
              <h3
                className="text-text-primary"
                style={{
                  fontFamily: '"Outfit", system-ui, sans-serif',
                  fontWeight: 600,
                  fontSize: '1.2rem',
                  marginBottom: '12px',
                  lineHeight: 1.3,
                }}
              >
                {f.title}
              </h3>
              <p className="text-text-secondary text-base leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
