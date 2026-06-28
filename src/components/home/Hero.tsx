import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import heroBg from '@/data/video1.mp4'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])

  return (
    <section
      ref={ref}
      className="snap-section relative overflow-hidden theme-dark text-text-primary"
      style={{ height: 'calc(100vh - 64px)', backgroundColor: '#111214' }}
    >
      {/* Parallax video layer */}
      <motion.div className="absolute inset-0 w-full h-full" style={{ y: videoY, willChange: 'transform' }}>
        <video
          src={heroBg}
          className="w-full h-full object-cover"
          style={{ opacity: 0.75 }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#161618]/95 via-[#161618]/75 to-[#D4AF37]/25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-transparent to-transparent" />
      </motion.div>

      {/* Content — parallax + fade on scroll */}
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
          {/* Main hero grid */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center"
            style={{ flex: 1, paddingTop: 'clamp(24px, 7vh, var(--section-padding))' }}
          >
            {/* Left: headline + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.25, 0, 0, 1] }}
            >
              <p className="eyebrow mb-6 text-primary">Precision Built in Kerala</p>
              <h1
                className="hero-headline drop-shadow-lg"
                style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif' }}
              >
                Intelligent incubators and <br />
                premium dehydrators.
              </h1>
              <p className="body-text mt-6 text-text-primary/90" style={{ maxWidth: '480px', fontSize: '1.1rem', lineHeight: '1.6' }}>
                Engineered for maximum yield and efficiency. Magnum Innovations delivers fully automatic, factory-direct equipment trusted by 500+ professionals across India.
              </p>
              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <Link to="/products" className="btn-primary">
                  Explore Products
                </Link>
                <Link to="/about" className="btn-ghost">
                  Our Story
                </Link>
              </div>
            </motion.div>

            {/* Right: stat watermark — desktop only */}
            <motion.div
              className="relative hidden lg:flex flex-col items-end justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 leading-none select-none pointer-events-none"
                style={{
                  fontFamily: '\"Space Grotesk\", system-ui, sans-serif',
                  fontWeight: 200,
                  fontSize: 'clamp(6rem, 15vw, 12rem)',
                  color: 'var(--color-border-subtle)',
                  userSelect: 'none',
                }}
                aria-hidden
              >
                500
              </div>
              <div className="relative z-10 flex flex-col gap-10 items-end">
                <div className="text-right">
                  <p style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: '4rem', fontWeight: 300, lineHeight: 1, color: 'var(--color-text-primary)' }}>
                    500+
                  </p>
                  <p className="eyebrow mt-2">happy customers</p>
                </div>
                <div className="text-right">
                  <p style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: '3rem', fontWeight: 300, lineHeight: 1, color: 'var(--color-text-primary)' }}>
                    4.3★
                  </p>
                  <p className="eyebrow mt-2">rated on IndiaMART</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats bar — anchored to bottom */}
          <div style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="grid grid-cols-3">
              {[
                { num: '5+', label: 'Years' },
                { num: '8', label: 'Categories' },
                { num: 'Pan-India', label: 'Delivery' },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="stat-cell"
                  style={{ borderRight: i < 2 ? '1px solid var(--color-border)' : 'none', padding: 'clamp(14px, 3vh, 28px) 0' }}
                >
                  <p style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: '2rem', fontWeight: 300, color: 'var(--color-text-primary)', lineHeight: 1 }}>
                    {s.num}
                  </p>
                  <p className="eyebrow mt-2">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Animated scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        style={{ opacity: indicatorOpacity }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} color="rgba(255,255,255,0.3)" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  )
}
