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
    image: '/images/magnum_70_transparent.png',
    specs: ['70 eggs', 'Auto turn', 'HYLAM body'],
  },
  {
    slug: 'magnum-100-egg-incubator',
    name: 'Magnum 100',
    subtitle: 'Egg Incubator',
    price: 20000,
    image: '/images/magnum_100_transparent.png',
    specs: ['100 eggs', 'Forced air', '±0.1 °C'],
  },
  {
    slug: 'magnum-500-egg-setter-hatcher',
    name: 'Magnum 500',
    subtitle: 'Setter + Hatcher',
    price: 40000,
    image: '/images/magnum_500_transparent.png',
    specs: ['500 eggs', 'Commercial', 'PID control'],
  },
  {
    slug: 'magnum-spices-dryer-machine',
    name: 'Spices Dryer',
    subtitle: 'Food Dehydrator',
    price: 28000,
    image: '/images/magnum_dryer_transparent.png',
    specs: ['10–50 kg/hr', '40–100 °C', 'Tray dryer'],
  },
  {
    slug: 'magnum-150-egg-incubator',
    name: 'Magnum 150',
    subtitle: 'Egg Incubator',
    price: 24000,
    image: '/images/magnum_100_transparent.png',
    specs: ['150 eggs', 'Auto turn', 'Precision control'],
  },
  {
    slug: 'magnum-300-egg-incubator',
    name: 'Magnum 300',
    subtitle: 'Egg Incubator',
    price: 32000,
    image: '/images/magnum_500_transparent.png',
    specs: ['300 eggs', 'Dual fan', 'Commercial grade'],
  },
  {
    slug: 'magnum-fruit-dehydrator',
    name: 'Fruit Dehydrator',
    subtitle: 'Food Dehydrator',
    price: 35000,
    image: '/images/magnum_dryer_transparent.png',
    specs: ['Stainless steel', 'Multi-tray', 'Timer control'],
  },
  {
    slug: 'magnum-mini-incubator',
    name: 'Magnum Mini',
    subtitle: 'Hobby Incubator',
    price: 8500,
    image: '/images/magnum_70_transparent.png',
    specs: ['30 eggs', 'Compact', 'Easy clean'],
  },
]

export function ProductsPreview() {
  return (
    <section
      className="snap-section bg-animate-1 text-gray-900"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
        borderTop: '1px solid var(--color-border-subtle)'
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        {/* Header row */}
        <ScrollReveal variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-4 text-primary font-bold tracking-widest">
                FEATURED PRODUCTS
              </p>
              <h2
                className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600"
                style={{
                  fontFamily: '"Space Grotesk", system-ui, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                }}
              >
                Featured products
              </h2>
            </div>
            <Link
              to="/products"
              className="btn-primary"
              style={{ alignSelf: 'flex-end', flexShrink: 0 }}
            >
              Explore all products →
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
              whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all overflow-hidden flex flex-col"
            >
              {/* Product image */}
              <div className="bg-gray-50/50 relative" style={{ aspectRatio: '4/3', overflow: 'hidden', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                {p.image ? (
                  <motion.img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-contain p-4 drop-shadow-2xl"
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
                  <p className="text-text-secondary" style={{ fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 'bold' }}>
                    {p.subtitle}
                  </p>
                  <h3
                    className="text-text-primary"
                    style={{
                      fontFamily: '"Space Grotesk", system-ui, sans-serif',
                      fontWeight: 600,
                      fontSize: '1.25rem',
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
                      className="bg-primary/10 text-primary border border-primary/20 rounded-none"
                      style={{
                        fontSize: '0.7rem',
                        padding: '4px 10px',
                        letterSpacing: '0.05em',
                        fontWeight: 600,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div
                  className="flex items-center justify-between mt-auto pt-4 border-t border-border"
                >
                  <span className="text-text-primary" style={{ fontFamily: '"Outfit", system-ui, sans-serif', fontWeight: 600, fontSize: '1.1rem' }}>
                    {formatPrice(p.price)}
                  </span>
                  <Link
                    to={`/products/${p.slug}`}
                    className="text-primary font-bold text-sm hover:text-primary-hover transition-colors flex items-center gap-1"
                  >
                    View details <span>→</span>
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
