type BadgeVariant = 'brand' | 'green' | 'red' | 'neutral' | 'blue'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  brand:   'bg-brand-100 text-brand-700',
  green:   'bg-green-100 text-green-700',
  red:     'bg-red-100 text-red-700',
  neutral: 'bg-neutral-100 text-neutral-600',
  blue:    'bg-blue-100 text-blue-700',
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
