import { type ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade'

const variantMap: Record<RevealVariant, Variants> = {
  up:    { hidden: { opacity: 0, y: 40 },      visible: { opacity: 1, y: 0 } },
  down:  { hidden: { opacity: 0, y: -40 },     visible: { opacity: 1, y: 0 } },
  left:  { hidden: { opacity: 0, x: -56 },     visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 56 },      visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.93 }, visible: { opacity: 1, scale: 1 } },
  fade:  { hidden: { opacity: 0 },             visible: { opacity: 1 } },
}

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  delay?: number
  variant?: RevealVariant
  duration?: number
}

export function ScrollReveal({
  children,
  className = '',
  style,
  delay = 0,
  variant = 'up',
  duration = 0.7,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px' }}
      variants={variantMap[variant]}
      transition={{ duration, ease: [0.25, 0, 0, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
