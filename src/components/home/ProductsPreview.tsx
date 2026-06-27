import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { formatPrice } from '@/utils/formatPrice'

const featured = [
  {
    slug: 'magnum-70-egg-incubator',
    name: 'Magnum 70',
    subtitle: 'Egg Incubator',
    price: 15000,
    image: 'https://5.imimg.com/data5/ANDROID/Default/2026/4/600785547/CT/VF/LN/80524934/product-jpeg-500x500.jpg',
    specs: ['70 eggs', 'Auto turn', 'HYLAM body'],
  },
  {
    slug: 'magnum-100-egg-incubator',
    name: 'Magnum 100',
    subtitle: 'Egg Incubator',
    price: 20000,
    image: 'https://5.imimg.com/data5/YZ/QX/RO/SELLER-80524934/fully-automatic-egg-hatching-machine-for-home-use-500x500.jpg',
    specs: ['100 eggs', 'Forced air', '±0.1 °C'],
  },
  {
    slug: 'magnum-500-egg-setter-hatcher',
    name: 'Magnum 500',
    subtitle: 'Setter + Hatcher',
    price: 40000,
    image: 'https://5.imimg.com/data5/WB/SK/NO/ANDROID-80524934/beautyplus-20191022194132418-save-jpg-500x500.jpg',
    specs: ['500 eggs', 'Commercial', 'PID control'],
  },
  {
    slug: 'magnum-spices-dryer-machine',
    name: 'Spices Dryer',
    subtitle: 'Food Dehydrator',
    price: 28000,
    image: 'https://5.imimg.com/data5/ANDROID/Default/2026/6/617071775/ES/PM/DO/80524934/product-jpeg-500x500.jpg',
    specs: ['10–50 kg/hr', '40–100 °C', 'Tray dryer'],
  },
]

export function ProductsPreview() {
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
        {/* Header row */}
        <ScrollReveal variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-4" style={{ color: 'rgba(245,245,243,0.5)', letterSpacing: '0.15em', fontSize: '0.7rem' }}>
                FEATURED PRODUCTS
              </p>
              <h2
                style={{
                  fontFamily: '"DM Serif Display", Georgia, serif',
                  fontWeight: 400,
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  color: '#f5f5f3',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                }}
              >
                Featured products
              </h2>
            </div>
            <Link
              to="/products"
              className="btn-ghost"
              style={{ alignSelf: 'flex-end', flexShrink: 0 }}
            >
              All products →
            </Link>
          </div>
        </ScrollReveal>

        {/* Product cards grid — with gaps */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: '16px' }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {featured.map((p) => (
            <motion.article
              key={p.slug}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.25, 0, 0, 1] } },
              }}
              whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Product image */}
              <div style={{ aspectRatio: '4/3', background: 'var(--color-surface)', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {p.image ? (
                  <motion.img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                      <rect x="4" y="10" width="32" height="24" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: '20px 20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {/* Category + name */}
                <div>
                  <p style={{ fontSize: '0.65rem', color: 'rgba(245,245,243,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px' }}>
                    {p.subtitle}
                  </p>
                  <h3
                    style={{
                      fontFamily: '"DM Serif Display", Georgia, serif',
                      fontWeight: 400,
                      fontSize: '1.15rem',
                      color: '#f5f5f3',
                      lineHeight: 1.2,
                    }}
                  >
                    {p.name}
                  </h3>
                </div>

                {/* Spec tags */}
                <div className="flex flex-wrap gap-2">
                  {p.specs.map(s => (
                    <span
                      key={s}
                      style={{
                        fontSize: '0.7rem',
                        color: 'rgba(245,245,243,0.65)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        padding: '3px 8px',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div
                  className="flex items-center justify-between mt-auto pt-4"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <span style={{ fontFamily: '"DM Sans", system-ui, sans-serif', fontWeight: 400, fontSize: '1.05rem', color: '#f5f5f3' }}>
                    {formatPrice(p.price)}
                  </span>
                  <Link
                    to={`/products/${p.slug}`}
                    className="btn-ghost"
                    style={{ padding: '6px 14px', fontSize: '0.7rem' }}
                  >
                    View →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
