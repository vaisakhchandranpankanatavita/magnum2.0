interface TickerBandProps {
  text: string
  speed?: number
  className?: string
}

export function TickerBand({ text, speed = 35, className = '' }: TickerBandProps) {
  const repeated = `${text} · ${text} · `

  return (
    <div className={`ticker-wrap overflow-hidden ${className}`}>
      <div
        className="ticker-track"
        style={{ '--ticker-speed': `${speed}s` } as React.CSSProperties}
      >
        <span className="text-ticker uppercase whitespace-nowrap pr-8" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.2em', fontSize: '0.7rem' }}>
          {repeated}
        </span>
        <span className="text-ticker uppercase whitespace-nowrap pr-8" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.2em', fontSize: '0.7rem' }} aria-hidden>
          {repeated}
        </span>
      </div>
    </div>
  )
}
