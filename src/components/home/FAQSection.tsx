import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Do you ship machines outside of Kerala?',
    a: 'Yes, we ship our incubators and dehydrators securely across all of India using trusted logistics partners. We ensure all equipment is heavily crated for safe transit.',
  },
  {
    q: 'What is the warranty period?',
    a: 'All Magnum products come with a comprehensive 1-year warranty covering manufacturing defects. We also provide lifetime paid service and spare parts availability.',
  },
  {
    q: 'Can the dehydrator be used for both fruits and meats?',
    a: 'Absolutely. Our PID controllers allow you to set precise temperatures and humidity extraction rates, making our dryers suitable for spices, fruits, fish, and meats.',
  },
  {
    q: 'Are the incubators fully automatic?',
    a: 'Yes, our incubators feature fully automatic egg turning, temperature regulation, and humidity management. Once set, you only need to ensure water is available in the tray.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      className="snap-section bg-animate-1"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <ScrollReveal variant="up" className="text-center mb-16">
          <p className="eyebrow mb-4 text-primary font-bold tracking-widest uppercase">
            Questions?
          </p>
          <h2
            className="section-headline text-transparent bg-clip-text bg-gradient-to-br from-text-primary to-accent-purple mx-auto"
            style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif' }}
          >
            Frequently asked questions.
          </h2>
        </ScrollReveal>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <ScrollReveal key={i} variant="up" delay={i * 0.1}>
                <div
                  className="bg-bg border border-border rounded-none overflow-hidden transition-colors"
                  style={{ borderColor: isOpen ? 'var(--color-primary)' : '' }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span
                      className="font-bold text-text-primary"
                      style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif', fontSize: '1.1rem' }}
                    >
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="text-primary"
                    >
                      <ChevronDown size={24} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="p-6 pt-0 text-text-secondary leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
