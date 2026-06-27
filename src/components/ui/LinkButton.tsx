import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface LinkButtonProps extends LinkProps {
  variant?: Variant
  size?: Size
  className?: string
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800',
  secondary: 'bg-neutral-800 text-white hover:bg-neutral-700 active:bg-neutral-900',
  outline:   'border border-brand-600 text-brand-600 hover:bg-brand-50 active:bg-brand-100',
  ghost:     'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm min-h-[2.75rem]',
  md: 'px-5 py-2.5 text-base min-h-[2.75rem]',
  lg: 'px-7 py-3.5 text-lg min-h-[3rem]',
}

export function LinkButton({ variant = 'primary', size = 'md', className = '', children, ...props }: LinkButtonProps) {
  return (
    <Link
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg font-semibold
        transition-colors duration-150
        ${variantClasses[variant]} ${sizeClasses[size]} ${className}
      `}
      {...props}
    >
      {children}
    </Link>
  )
}
