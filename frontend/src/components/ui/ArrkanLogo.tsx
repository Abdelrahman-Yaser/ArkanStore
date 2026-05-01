interface LogoProps {
  variant?: 'dark' | 'light' | 'gold'
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
}

export function ArrkanLogo({ variant = 'dark', size = 'md', showTagline = false }: LogoProps) {
  const sizes = { sm: 28, md: 36, lg: 52 }
  const h = sizes[size]

  const colors = {
    dark:  { bg: 'transparent', text: '#1A1A1A', accent: '#B07C3F', sub: '#B07C3F' },
    light: { bg: 'transparent', text: '#FFFFFF', accent: '#B07C3F', sub: '#E8D5B0' },
    gold:  { bg: 'transparent', text: '#B07C3F', accent: '#B07C3F', sub: '#8F6330' },
  }
  const c = colors[variant]

  const scale = h / 36
  const iconW = 24 * scale
  const gap = 10 * scale

  return (
    <svg
      height={h}
      viewBox={`0 0 ${Math.round((iconW + gap + 120 * scale))} ${h}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Arrkan"
    >
      {/* Diamond icon mark */}
      <g transform={`translate(${iconW / 2}, ${h / 2})`}>
        {/* Outer diamond */}
        <polygon
          points={`0,${-10 * scale} ${8 * scale},0 0,${10 * scale} ${-8 * scale},0`}
          fill="none"
          stroke={c.accent}
          strokeWidth={1.5 * scale}
        />
        {/* Inner diamond fill */}
        <polygon
          points={`0,${-5 * scale} ${4 * scale},0 0,${5 * scale} ${-4 * scale},0`}
          fill={c.accent}
        />
        {/* Top accent line */}
        <line x1="0" y1={-10 * scale} x2="0" y2={-15 * scale} stroke={c.accent} strokeWidth={1.5 * scale} />
        <line x1={-3 * scale} y1={-14 * scale} x2={3 * scale} y2={-14 * scale} stroke={c.accent} strokeWidth={scale} />
      </g>

      {/* Vertical divider */}
      <line
        x1={iconW + gap / 2}
        y1={h * 0.2}
        x2={iconW + gap / 2}
        y2={h * 0.8}
        stroke={c.accent}
        strokeWidth={0.5}
        opacity="0.4"
      />

      {/* Brand name */}
      <text
        x={iconW + gap}
        y={showTagline ? h * 0.46 : h * 0.62}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize={15 * scale}
        fontWeight="700"
        fill={c.text}
        letterSpacing={3 * scale}
      >
        ARRKAN
      </text>

      {/* Arabic name */}
      {showTagline && (
        <text
          x={iconW + gap}
          y={h * 0.78}
          fontFamily="'Noto Naskh Arabic', 'Traditional Arabic', Arial, sans-serif"
          fontSize={9 * scale}
          fill={c.sub}
          letterSpacing={scale}
        >
          أركان
        </text>
      )}
    </svg>
  )
}
