import { motion } from 'framer-motion'

const stats = [
  { num: '500+', label: 'Units sold', sub: 'Across India' },
  { num: '4.3 ★', label: 'Average rating', sub: 'IndiaMART verified' },
  { num: '1 yr', label: 'Warranty', sub: 'On every unit' },
  { num: '24/7', label: 'Support', sub: 'Lifetime assistance' },
]

export function TrustSection() {
  return (
    <section
      className="theme-dark text-text-primary"
      style={{
        padding: 'calc(var(--section-padding) / 2) var(--container-px) var(--section-padding)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 rounded-none border border-border bg-surface overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 32 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0, 0, 1] } },
              }}
              style={{
                padding: 'clamp(32px, 5vw, 48px) clamp(24px, 4vw, 40px)',
                borderRight: i < stats.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}
            >
              <p
                style={{
                  fontFamily: '\"Space Grotesk\", system-ui, sans-serif',
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  fontWeight: 300,
                  color: 'var(--color-text-primary)',
                  lineHeight: 1,
                  marginBottom: '10px',
                }}
              >
                {s.num}
              </p>
              <p className="eyebrow mb-2 text-primary">{s.label}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 300, letterSpacing: '0.01em' }}>
                {s.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
