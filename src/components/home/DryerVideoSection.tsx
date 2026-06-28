import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import dryerBg from '@/data/dryer.mp4'

const highlights = [
  { label: 'Spice Dryers', sub: 'Chilli · Pepper · Cardamom' },
  { label: 'Fruit & Veg Dryers', sub: '10–50 kg capacity' },
  { label: 'Copra Dryers', sub: 'Up to 250 kg/batch' },
]

export function DryerVideoSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      className="snap-section relative overflow-hidden theme-dark text-text-primary"
      style={{ height: 'calc(100vh - 64px)', backgroundColor: '#0e1209' }}
    >
      {/* Parallax video layer */}
      <motion.div className="absolute inset-0 w-full h-full" style={{ y: videoY, willChange: 'transform' }}>
        <video
          src={dryerBg}
          className="w-full h-full object-cover"
          style={{ opacity: 0.65 }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0e1209]/95 via-[#0e1209]/70 to-[#4a7c59]/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1209] via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative h-full flex flex-col"
      >
        <div
          style={{
            maxWidth: 'var(--container-max)',
            margin: '0 auto',
            padding: '0 var(--container-px)',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}
        >
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center"
            style={{ flex: 1, paddingTop: 'clamp(24px, 7vh, var(--section-padding))' }}
          >
            {/* Left: headline + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.25, 0, 0, 1] }}
            >
              <p className="eyebrow mb-6 text-primary">Food Processing Equipment</p>
              <h2
                className="hero-headline drop-shadow-lg"
                style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif' }}
              >
                Premium food dryers &amp; <br />
                dehydrators.
              </h2>
              <p
                className="body-text mt-6 text-text-primary/90"
                style={{ maxWidth: '480px', fontSize: '1.1rem', lineHeight: '1.6' }}
              >
                From spices to copra — Magnum Innovations manufactures electric tray dryers built for Kerala's farmers, cooperatives, and food processors. SS304 food-grade. Factory-direct pricing.
              </p>
              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <Link to="/products?category=food-dehydrators" className="btn-primary">
                  View Dryers
                </Link>
                <Link to="/contact" className="btn-ghost">
                  Get a Quote
                </Link>
              </div>
            </motion.div>

            {/* Right: product highlights — desktop only */}
            <motion.div
              className="relative hidden lg:flex flex-col items-end justify-center gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.15 }}
                  className="text-right border-r-2 border-primary pr-5"
                >
                  <p
                    style={{
                      fontFamily: '"Space Grotesk", system-ui, sans-serif',
                      fontSize: '1.5rem',
                      fontWeight: 300,
                      lineHeight: 1.2,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {h.label}
                  </p>
                  <p className="eyebrow mt-1 text-text-secondary">{h.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="grid grid-cols-3">
              {[
                { num: 'SS304', label: 'Food-Grade Steel' },
                { num: '40–100°C', label: 'Temperature Range' },
                { num: '2 Yr', label: 'Warranty' },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="stat-cell"
                  style={{
                    borderRight: i < 2 ? '1px solid var(--color-border)' : 'none',
                    padding: 'clamp(14px, 3vh, 28px) 0',
                  }}
                >
                  <p
                    style={{
                      fontFamily: '"Space Grotesk", system-ui, sans-serif',
                      fontSize: '1.6rem',
                      fontWeight: 300,
                      color: 'var(--color-text-primary)',
                      lineHeight: 1,
                    }}
                  >
                    {s.num}
                  </p>
                  <p className="eyebrow mt-2">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
