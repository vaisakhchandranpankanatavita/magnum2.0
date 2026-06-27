import { motion } from 'framer-motion'
import { SEO } from '@/components/seo/SEO'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { CTASection } from '@/components/home/CTASection'

const teamStats = [
  { num: '2019', label: 'Founded' },
  { num: '45+', label: 'Employees' },
  { num: '500+', label: 'Units sold' },
  { num: 'Ernakulam', label: 'Kerala' },
]

const whyItems = [
  { title: 'Dual-voltage inputs', body: "Works on AC mains and 12V DC — keeps running during power cuts without any manual switching." },
  { title: 'Humidity-resistant builds', body: "Designed for Kerala's coastal climate. ABS shell resists warping; seals prevent moisture ingress." },
  { title: 'Local spare parts', body: 'Every serviceable component is available from our Ernakulam store. No waiting for international couriers.' },
  { title: 'Direct from factory', body: 'No distributor markup. You buy at factory price and get direct support from the people who built it.' },
]

const certs = [
  { name: 'ISO 9001:2015', desc: 'Quality Management' },
  { name: 'BIS Certified', desc: 'Bureau of Indian Standards' },
  { name: 'FSSAI', desc: 'Food Safety Standards' },
  { name: 'MSME', desc: 'Registered Enterprise' },
]

export default function About() {
  return (
    <div className="page-enter" style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <SEO
        title="About Us — Egg Incubator Manufacturer, Ernakulam Kerala"
        description="Magnum Innovations is a Ernakulam-based manufacturer of egg incubators, food dehydrators, and poultry equipment. Trusted by farmers across India since 2019."
        canonicalPath="/about"
      />

      {/* Hero section */}
      <section style={{ padding: 'var(--section-padding) var(--container-px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <ScrollReveal variant="left">
              <p className="eyebrow mb-6">About us</p>
              <h1
                className="section-headline"
                style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif' }}
              >
                Built in Ernakulam.<br />Trusted across India.
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={0.1}>
              <p className="body-text mb-6">
                Magnum Innovations was established in 2019 by N Nair in HMT Kalamassery, Ernakulam with one clear idea: Indian poultry farmers and food processors deserved reliable, precision-built equipment at an honest price — not expensive imports with slow support.
              </p>
              <p className="body-text">
                We design and manufacture fully automatic egg incubators, tray dryers, and dehydrators from our facility in Ernakulam, Kerala. Over 500 units delivered. Every order ships with a warranty and direct-from-manufacturer support — not through a distributor.
              </p>
            </ScrollReveal>
          </div>

          {/* Stat cells — stagger */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 mt-20"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderLeft: '1px solid rgba(255,255,255,0.08)' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {teamStats.map(s => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0, 0, 1] } },
                }}
                style={{
                  padding: '40px 32px',
                  borderRight: '1px solid rgba(255,255,255,0.08)',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <p
                  style={{
                    fontFamily: '\"Space Grotesk\", system-ui, sans-serif',
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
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
      </section>

      {/* Story section */}
      <section style={{ padding: 'var(--section-padding) var(--container-px)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Why choose us */}
            <ScrollReveal variant="left">
              <p className="eyebrow mb-6">Why Magnum</p>
              <h2
                className="section-headline"
                style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', marginBottom: '32px' }}
              >
                Designed for Indian conditions
              </h2>
              <motion.div
                className="flex flex-col gap-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {whyItems.map(item => (
                  <motion.div
                    key={item.title}
                    variants={{
                      hidden: { opacity: 0, x: -24 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] } },
                    }}
                    style={{ borderLeft: '1px solid rgba(255,255,255,0.08)', paddingLeft: '24px' }}
                  >
                    <h3 style={{ fontFamily: '\"Outfit\"', fontWeight: 400, fontSize: '0.95rem', color: 'var(--color-text-primary)', marginBottom: '6px' }}>
                      {item.title}
                    </h3>
                    <p className="body-text" style={{ fontSize: '0.9rem' }}>{item.body}</p>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>

            {/* Certifications */}
            <ScrollReveal variant="right" delay={0.15}>
              <p className="eyebrow mb-6">Certifications</p>
              <h2
                className="section-headline"
                style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', marginBottom: '32px' }}
              >
                Standards we meet
              </h2>
              <motion.div
                className="grid grid-cols-2"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {certs.map((cert, i) => (
                  <motion.div
                    key={cert.name}
                    variants={{
                      hidden: { opacity: 0, scale: 0.94 },
                      visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] } },
                    }}
                    style={{
                      padding: '32px 24px',
                      borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                      borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                    }}
                  >
                    <p style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontSize: '1.2rem', color: 'var(--color-text-primary)', marginBottom: '6px' }}>
                      {cert.name}
                    </p>
                    <p className="eyebrow">{cert.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
