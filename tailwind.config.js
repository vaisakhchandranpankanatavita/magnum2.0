/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#0d0d0d',
        surface: '#141414',
        'text-primary':   '#f5f5f3',
        'text-secondary': 'rgba(245,245,243,0.5)',
        'text-muted':     'rgba(245,245,243,0.3)',
        border:           'rgba(255,255,255,0.08)',
        'border-hover':   'rgba(255,255,255,0.2)',
        'border-subtle':  'rgba(255,255,255,0.06)',
      },
      fontFamily: {
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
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
        DEFAULT: '0',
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
