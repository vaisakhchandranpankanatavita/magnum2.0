/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        'bg-light': 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-light': 'var(--color-surface)',
        
        primary: {
          DEFAULT: '#D4AF37',
          hover: '#C39F2D',
          light: '#FDF8EC',
        },
        
        accent: {
          cyan: '#06b6d4',
          emerald: '#10b981',
          purple: '#8b5cf6',
          orange: '#f97316',
        },
        
        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-muted': 'var(--color-text-muted)',
        'text-primary-light': 'var(--color-text-primary)',
        'text-secondary-light': 'var(--color-text-secondary)',
        'text-muted-light': 'var(--color-text-muted)',
        
        border: 'var(--color-border)',
        'border-hover': 'var(--color-border-hover)',
        'border-subtle': 'var(--color-border-subtle)',
        'border-light': 'var(--color-border)',
      },
      fontFamily: {
        sans:    ['"Outfit"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero':    ['clamp(3rem, 8vw, 7rem)',   { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'section': ['clamp(2rem, 5vw, 4rem)',   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'eyebrow': ['0.65rem',                  { lineHeight: '1', letterSpacing: '0.15em' }],
        'nav':     ['0.8rem',                   { lineHeight: '1', letterSpacing: '0.02em' }],
        'ticker':  ['0.7rem',                   { lineHeight: '1', letterSpacing: '0.2em' }],
      },
      spacing: {
        'section': '120px',
        'container-px': '48px',
        'card': '40px',
      },
      maxWidth: {
        'container': '1200px',
      },
      screens: {
        sm:  '640px',
        md:  '768px',
        lg:  '1024px',
        xl:  '1280px',
        '2xl': '1536px',
      },
      borderRadius: {
        'sm': '0.125rem',
        DEFAULT: '0.25rem',
        'md': '0.375rem',
        'lg': '0.4rem',
        'xl': '0.5rem',
        '2xl': '0.6rem',
        '3xl': '0.75rem',
        full: '9999px',
        none: '0',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        revealUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'ticker':    'ticker 35s linear infinite',
        'ticker-slow': 'ticker 50s linear infinite',
        'fade-in':   'fadeIn 0.4s ease forwards',
        'reveal-up': 'revealUp 0.6s ease forwards',
      },
    },
  },
  plugins: [],
}
