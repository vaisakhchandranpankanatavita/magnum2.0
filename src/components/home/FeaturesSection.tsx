import { Thermometer, Zap, ShieldCheck, Leaf, Activity, Wind } from 'lucide-react'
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
  },
  {
    Icon: Activity,
    title: 'Industrial Sensors',
    body: 'Advanced solid-state sensors monitor temperature and humidity 100 times per second to prevent hot-spots and maintain ideal parameters.',
    colorClass: 'text-accent-orange',
    bgClass: 'bg-accent-orange/10',
  },
  {
    Icon: Wind,
    title: 'Automated Ventilation',
    body: 'Intelligent exhaust systems automatically expel excess CO2 and regulate fresh air exchange based on real-time incubation metrics.',
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  }
]

export function FeaturesSection() {
  return (
    <section
      className="snap-section bg-animate-2"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Text & Image */}
          <div className="lg:col-span-5 flex flex-col h-full justify-center">
            <ScrollReveal variant="left">
              <p className="eyebrow mb-6 text-primary font-bold tracking-widest">WHY MAGNUM?</p>
              <h2
                className="section-headline text-transparent bg-clip-text bg-gradient-to-br from-text-primary to-accent-cyan"
                style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif' }}
              >
                Engineering that earns your trust.
              </h2>
              <p className="mt-4 text-text-secondary text-lg mb-12">
                We don't just assemble parts; we engineer complete solutions. Our equipment is designed to eliminate guesswork, ensuring maximum hatch rates and perfect dehydration every single time.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="up" delay={0.2} className="relative mt-auto w-full max-w-sm mx-auto lg:mx-0 overflow-hidden rounded-xl border border-border shadow-xl">
              <img 
                src="/images/magnum_100_studio.png" 
                alt="Magnum Incubator Engineering" 
                className="w-full h-auto object-cover relative z-10 transition-transform duration-700 hover:scale-105" 
              />
            </ScrollReveal>
          </div>

          {/* Right: Feature Cards */}
          <motion.div
            className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6"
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
              className="h-full bg-surface rounded-none p-8 border border-border hover:border-primary/40 transition-all cursor-default"
            >
              <div
                className={`flex items-center justify-center mb-6 rounded-none ${f.bgClass} ${f.colorClass}`}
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
      </div>
    </section>
  )
}
