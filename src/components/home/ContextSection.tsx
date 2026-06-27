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
      className="snap-section relative overflow-hidden"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
        background: 'var(--color-bg)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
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
            fontFamily: '"DM Serif Display", Georgia, serif',
            fontWeight: 200,
            fontSize: 'clamp(8rem, 20vw, 18rem)',
            lineHeight: 1,
            color: 'var(--color-text-primary)',
          }}
        >
          01
        </span>
      </motion.div>

      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Pull quote — slides in from left */}
          <ScrollReveal variant="left">
            <p className="eyebrow mb-8">Context</p>
            <blockquote
              style={{
                fontFamily: '"DM Serif Display", Georgia, serif',
                fontWeight: 400,
                fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
                lineHeight: 1.2,
                color: 'var(--color-text-primary)',
                letterSpacing: '-0.02em',
                margin: 0,
                padding: 0,
                border: 'none',
              }}
            >
              "We build the machines that feed families and hatch futures — right here in Kochi."
            </blockquote>
          </ScrollReveal>

          {/* Right: body + stat cells — slides in from right */}
          <div>
            <ScrollReveal variant="right" delay={0.1}>
              <p className="body-text mb-6">
                Magnum Innovations started with one clear idea: Indian poultry farmers and food processors deserved reliable, precision-built equipment at an honest price — not expensive imports with slow support.
              </p>
              <p className="body-text mb-12">
                Since 2019 we have designed and manufactured fully automatic egg incubators, multi-tray food dehydrators, and essential poultry accessories from our facility in Kochi, Kerala. Every unit ships with a warranty and direct-from-manufacturer support.
              </p>
            </ScrollReveal>

            {/* Stat cells — stagger up */}
            <motion.div
              className="grid grid-cols-2"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}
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
                    borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                    borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"DM Serif Display", Georgia, serif',
                      fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                      fontWeight: 300,
                      color: 'var(--color-text-primary)',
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
