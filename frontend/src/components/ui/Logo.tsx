import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'light' | 'dark' | 'auto'
  showTagline?: boolean
}

export function Logo({ size = 'md', variant = 'auto', showTagline = false }: LogoProps) {
  const sizes = { sm: { mark: 28, name: 16, tag: 8 }, md: { mark: 36, name: 20, tag: 9 }, lg: { mark: 52, name: 28, tag: 11 } }
  const s = sizes[size]

  const color = variant === 'light' ? '#ffffff' : variant === 'dark' ? '#1A1A1A' : 'var(--color-text-primary)'
  const gold = '#B07C3F'

  return (
    <Link href="/" className="inline-flex flex-col items-center gap-0 select-none">
      <svg width={s.mark * 5.5} height={s.mark * 1.8} viewBox="0 0 220 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Ornament left line */}
        <line x1="0" y1="18" x2="40" y2="18" stroke={gold} strokeWidth="0.8"/>
        {/* Diamond ornament center */}
        <rect x="107" y="11" width="8" height="8" fill={gold} transform="rotate(45 111 15)"/>
        {/* Ornament right line */}
        <rect x="180" y="17.5" width="40" height="0.8" fill={gold}/>

        {/* Main brand name */}
        <text
          x="110"
          y="46"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="28"
          fontWeight="400"
          letterSpacing="8"
          fill={color}
        >ARRKAN</text>

        {/* Gold underline */}
        <line x1="28" y1="52" x2="192" y2="52" stroke={gold} strokeWidth="0.8"/>

        {/* Arabic name */}
        <text
          x="110"
          y="68"
          textAnchor="middle"
          fontFamily="serif"
          fontSize="14"
          fontWeight="400"
          letterSpacing="3"
          fill={gold}
        >أركان</text>
      </svg>

      {showTagline && (
        <span style={{ fontSize: 9, letterSpacing: 4, color: 'var(--color-text-secondary)', fontFamily: 'Georgia, serif', textTransform: 'uppercase', marginTop: 2 }}>
          Premium Unstitched Fabric
        </span>
      )}
    </Link>
  )
}
