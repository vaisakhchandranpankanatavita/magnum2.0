interface LogoMarkProps {
  height?: number
  className?: string
}

export function LogoMark({ height = 36, className }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 500 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ height, width: 'auto' }}
      className={className}
      aria-label="Magnum Innovations"
      role="img"
    >
      <defs>
        <linearGradient
          id="magnumGrad"
          x1="250" y1="80" x2="250" y2="440"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ff1133" />
          <stop offset="100%" stopColor="#8800cc" />
        </linearGradient>
      </defs>

      {/* m — left arch */}
      <path
        d="M 50,440 C 50,115 205,115 205,440"
        stroke="url(#magnumGrad)"
        strokeWidth="78"
        strokeLinecap="round"
        fill="none"
      />

      {/* m — right arch */}
      <path
        d="M 198,440 C 198,115 353,115 353,440"
        stroke="url(#magnumGrad)"
        strokeWidth="78"
        strokeLinecap="round"
        fill="none"
      />

      {/* i — arch */}
      <path
        d="M 346,440 C 346,140 468,140 468,440"
        stroke="url(#magnumGrad)"
        strokeWidth="70"
        strokeLinecap="round"
        fill="none"
      />

      {/* i — dot */}
      <circle cx="454" cy="42" r="38" fill="#ff0000" />
    </svg>
  )
}
