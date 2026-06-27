import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

const stats = [
  { num: '2019', label: 'Founded' },
  { num: '500+', label: 'Units delivered' },
  { num: 'GST', label: 'Registered' },
  { num: 'Pan-India', label: 'Shipping' },
]

export function ContextSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const decorY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const decorOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.07, 0.07, 0])

  return (
    <section
      ref={ref}
      className="snap-section relative overflow-hidden bg-animate-1"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
      }}
    >
      {/* Parallax decorative background number */}
      <motion.div
        aria-hidden
        className="absolute inset-0 flex items-center justify-end pointer-events-none select-none"
        style={{ y: decorY, opacity: decorOpacity, paddingRight: 'var(--container-px)' }}
      >
        <span
          style={{
            fontFamily: '\"Space Grotesk\", system-ui, sans-serif',
            fontWeight: 200,
            fontSize: 'clamp(8rem, 20vw, 18rem)',
            lineHeight: 1,
            color: '#e5e5e5', // light grey for background 01
          }}
        >
          01
        </span>
      </motion.div>

      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Pull quote — slides in from left */}
          <ScrollReveal variant="left">
            <p className="eyebrow mb-8 text-primary font-bold tracking-widest">OUR STORY</p>
            <blockquote
              className="text-text-primary"
              style={{
                fontFamily: '"Space Grotesk", system-ui, sans-serif',
                fontWeight: 600,
                fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                margin: 0,
                padding: 0,
                border: 'none',
              }}
            >
              "We build the machines that feed families and hatch futures — right here in Kochi."
            </blockquote>
            <div className="w-24 h-1 bg-primary mt-10 mb-10 rounded-full opacity-60"></div>
            
            <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-lg">
              Our engineering philosophy is rooted in practical utility. We understand that a farmer's livelihood depends on the reliability of their equipment. That's why every Magnum product is over-engineered for durability and designed for absolute ease of use.
            </p>
            
            <div className="mt-12 w-full max-w-md overflow-hidden rounded-xl shadow-lg border border-border">
              <img 
                src="/images/magnum_incubator_pro.png" 
                alt="Magnum Build Quality" 
                className="w-full h-auto object-cover transition-all duration-700 hover:scale-105" 
              />
            </div>
          </ScrollReveal>

          {/* Right: body + stat cells — slides in from right */}
          <div>
            <ScrollReveal variant="right" delay={0.1}>
              <div className="mb-10 w-full overflow-hidden border border-border shadow-2xl relative">
                <img 
                  src="/images/magnum_3_door_dehydrator_pro.png" 
                  alt="Magnum Incubators" 
                  className="w-full h-[400px] object-cover object-center transition-all duration-700 hover:scale-105" 
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay pointer-events-none"></div>
              </div>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                Magnum Innovations started with one clear idea: Indian poultry farmers and food processors deserved reliable, precision-built equipment at an honest price — not expensive imports with slow support.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed mb-12">
                Since 2019 we have designed and manufactured fully automatic egg incubators, multi-tray food dehydrators, and essential poultry accessories from our facility in Kochi, Kerala. Every unit ships with a warranty and direct-from-manufacturer support.
              </p>
            </ScrollReveal>

            {/* Stat cells — stagger up */}
            <motion.div
              className="grid grid-cols-2 rounded-none border border-border overflow-hidden bg-surface"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px' }}
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] } },
                  }}
                  style={{
                    padding: '32px 24px',
                    borderRight: i % 2 === 0 ? '1px solid var(--color-border-light, #e5e5e5)' : 'none',
                    borderBottom: i < 2 ? '1px solid var(--color-border-light, #e5e5e5)' : 'none',
                  }}
                >
                  <p
                    className="text-primary"
                    style={{
                      fontFamily: '"Space Grotesk", system-ui, sans-serif',
                      fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                      fontWeight: 600,
                      lineHeight: 1,
                      marginBottom: '8px',
                    }}
                  >
                    {s.num}
                  </p>
                  <p className="eyebrow">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
