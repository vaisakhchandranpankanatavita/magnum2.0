import { SEO } from '@/components/seo/SEO'
import { motion } from 'framer-motion'
import { Hero } from '@/components/home/Hero'
import { ContextSection } from '@/components/home/ContextSection'
import { FeaturesSection } from '@/components/home/FeaturesSection'
import { ProcessSection } from '@/components/home/ProcessSection'
import { ProductsPreview } from '@/components/home/ProductsPreview'
import { ApplicationsSection } from '@/components/home/ApplicationsSection'
import { TrustSection } from '@/components/home/TrustSection'
import { TestimonialSection } from '@/components/home/TestimonialSection'
import { FAQSection } from '@/components/home/FAQSection'
import { CTASection } from '@/components/home/CTASection'
import { DryerVideoSection } from '@/components/home/DryerVideoSection'

export default function Home() {
  return (
    <div className="page-enter relative text-text-primary">
      {/* Animated Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Subtle moving grid */}
        <motion.div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
          animate={{ backgroundPosition: ['0px 0px', '60px 60px'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Glowing floating orbs */}
        <motion.div
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(237,132,19,0.8) 0%, rgba(237,132,19,0) 70%)' }}
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        
        <motion.div
          className="absolute top-[40%] -right-[20%] w-[60vw] h-[60vw] rounded-full blur-[150px] opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(0,123,255,0.8) 0%, rgba(0,123,255,0) 70%)' }}
          animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <SEO
        title="Magnum Innovations — Egg Incubators, Food Dehydrators & Poultry Equipment, Kochi Kerala"
        description="Magnum Innovations, Kochi Kerala — manufacturer of egg incubators, food dehydrators, and poultry equipment. Trusted by 500+ farmers across India. Direct from factory."
        canonicalPath="/"
      />
      <div className="relative z-10">
        <Hero />
        <DryerVideoSection />
        <ContextSection />
        <FeaturesSection />
        <ProcessSection />
        <ProductsPreview />
        
        {/* Combined Applications & Trust Section to fit on one screen */}
        <section className="snap-section flex flex-col justify-center bg-animate-2" style={{ minHeight: 'calc(100vh - 64px)' }}>
          <ApplicationsSection />
          <TrustSection />
        </section>
        
        <TestimonialSection />
        <FAQSection />
        <CTASection />
      </div>
    </div>
  )
}
