import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Target, TrendingUp, ShieldCheck, Headset } from 'lucide-react'

const steps = [
  {
    icon: Target,
    title: 'Precision Automation',
    description: 'Set your parameters and let our PID controllers handle the rest. No more waking up at 3 AM to check temperatures.',
    colorClass: 'text-accent-orange',
    bgClass: 'bg-accent-orange/10',
  },
  {
    icon: TrendingUp,
    title: 'Maximum Yields',
    description: 'Whether it is a 95%+ hatch rate or perfectly dried spices without flavor loss, our engineering guarantees peak output.',
    colorClass: 'text-accent-emerald',
    bgClass: 'bg-accent-emerald/10',
  },
  {
    icon: ShieldCheck,
    title: 'Rapid ROI',
    description: 'Highly energy-efficient operation and zero maintenance downtime means your Magnum machine pays for itself within months.',
    colorClass: 'text-accent-purple',
    bgClass: 'bg-accent-purple/10',
  },
  {
    icon: Headset,
    title: '24/7 Technical Support',
    description: 'Direct manufacturer support means you never wait for answers. We provide video-call diagnostics and next-day parts dispatch.',
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
]

export function ProcessSection() {
  return (
    <section
      className="snap-section bg-animate-3"
      style={{
        padding: 'var(--section-padding) var(--container-px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Text */}
          <ScrollReveal variant="left">
            <p className="eyebrow mb-6 text-primary font-bold tracking-widest uppercase">
              The Magnum Process
            </p>
            <h2
              className="section-headline text-transparent bg-clip-text bg-gradient-to-br from-text-primary-light to-accent-orange mb-8"
              style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif' }}
            >
              How we scale your farm's profitability.
            </h2>
            <p className="text-text-secondary-light text-lg leading-relaxed mb-10 max-w-md">
              We design machines that take the human error out of agriculture and food processing. By automating the most critical environmental controls, we free you to focus on scaling your business.
            </p>
            <div className="flex gap-4">
              <div className="w-16 h-1 bg-primary rounded-full" />
              <div className="w-4 h-1 bg-primary/30 rounded-full" />
            </div>
            
            <div className="mt-12 w-full max-w-lg overflow-hidden border border-border shadow-2xl relative rounded-xl">
              <img 
                src="/images/magnum_incubator_large_pro.png" 
                alt="Magnum Results" 
                className="w-full h-auto object-cover transition-all duration-700 hover:scale-105" 
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-overlay pointer-events-none"></div>
            </div>
          </ScrollReveal>

          {/* Right Steps */}
          <motion.div
            className="flex flex-col gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px' }}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, x: 40 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0, 0, 1] } },
                }}
                className="flex gap-6 items-start"
              >
                <div className={`flex-shrink-0 w-14 h-14 rounded-2xl border border-border-light flex items-center justify-center shadow-md ${step.bgClass} ${step.colorClass}`}>
                  <step.icon size={26} strokeWidth={1.5} />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-text-primary-light mb-2"
                    style={{ fontFamily: '"Space Grotesk", system-ui, sans-serif' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-text-secondary-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
