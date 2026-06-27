import { Link } from 'react-router-dom'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function CTASection() {
  return (
    <section
      className="snap-section"
      style={{
        background: 'var(--color-bg)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: 'var(--section-padding) var(--container-px)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left — slides from left */}
          <ScrollReveal variant="left">
            <p className="eyebrow mb-6">Get started</p>
            <h2
              className="section-headline"
              style={{ fontFamily: '"DM Serif Display", Georgia, serif' }}
            >
              Ready to improve your farm?
            </h2>
          </ScrollReveal>

          {/* Right — slides from right */}
          <ScrollReveal variant="right" delay={0.1}>
            <p className="body-text mb-8" style={{ maxWidth: '400px' }}>
              Browse our full range of incubators and dehydrators. Fast delivery across India. Talk to us on WhatsApp for bulk pricing or a custom order.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-ghost">
                Shop products
              </Link>
              <a
                href="https://wa.me/918048270370"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                WhatsApp us →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
