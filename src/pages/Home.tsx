import { SEO } from '@/components/seo/SEO'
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

export default function Home() {
  return (
    <div className="page-enter">
      <SEO
        title="Magnum Innovations — Egg Incubators, Food Dehydrators & Poultry Equipment, Kochi Kerala"
        description="Magnum Innovations, Kochi Kerala — manufacturer of egg incubators, food dehydrators, and poultry equipment. Trusted by 500+ farmers across India. Direct from factory."
        canonicalPath="/"
      />
      <Hero />
      <ContextSection />
      <FeaturesSection />
      <ProcessSection />
      <ProductsPreview />
      <ApplicationsSection />
      <TrustSection />
      <TestimonialSection />
      <FAQSection />
      <CTASection />
    </div>
  )
}
