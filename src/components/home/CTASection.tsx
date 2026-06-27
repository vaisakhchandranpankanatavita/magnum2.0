import { Link } from 'react-router-dom'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function CTASection() {
  return (
    <section
      className="snap-section relative"
      style={{
        background: 'var(--color-primary, #F59E0B)',
        padding: 'var(--section-padding) var(--container-px)',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#F59E0B] via-[#F59E0B] to-[#D97706] mix-blend-multiply opacity-90" />
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left — slides from left */}
          <ScrollReveal variant="left">
            <p className="eyebrow mb-6 text-[#161618]/80 font-bold tracking-widest">GET STARTED</p>
            <h2
              className="section-headline text-[#161618]"
              style={{ fontFamily: '\"Space Grotesk\", system-ui, sans-serif' }}
            >
              Ready to scale up your production?
            </h2>
          </ScrollReveal>

          {/* Right — slides from right */}
          <ScrollReveal variant="right" delay={0.1}>
            <p className="body-text mb-8 text-[#161618]/90 font-medium" style={{ maxWidth: '400px' }}>
              Browse our full range of incubators and dehydrators. Fast delivery across India. Talk to us on WhatsApp for bulk pricing or a custom order.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-[#161618] text-primary px-8 py-3 rounded-full font-bold uppercase tracking-wider text-[0.75rem] hover:bg-[#202022] transition-all shadow-lg hover:shadow-xl">
                Explore Products
              </Link>
              <a
                href="https://wa.me/918048270370"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-transparent text-[#161618] border-2 border-[#161618] px-8 py-3 rounded-full font-bold uppercase tracking-wider text-[0.75rem] hover:bg-[#161618] hover:text-primary transition-all"
              >
                WhatsApp Us ↗
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
