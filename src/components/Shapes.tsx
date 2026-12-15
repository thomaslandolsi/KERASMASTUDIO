/** The official geometric elements: quarter circle, circle, half circle. Decorative only. */
type P = { className?: string; style?: React.CSSProperties; color?: string }

export const QuarterCircle = ({ className = '', style, color = 'var(--color-navy)' }: P) => (
  <svg aria-hidden="true" viewBox="0 0 100 100" className={className} style={style}>
    <path d="M100 0 V100 H0 A100 100 0 0 1 100 0 Z" fill={color} />
  </svg>
)
export const QuarterCircleDown = ({ className = '', style, color = 'var(--color-navy)' }: P) => (
  <svg aria-hidden="true" viewBox="0 0 100 100" className={className} style={style}>
    <path d="M0 0 H100 V100 A100 100 0 0 1 0 0 Z" fill={color} />
  </svg>
)
export const Circle = ({ className = '', style, color = 'var(--color-butter)' }: P) => (
  <svg aria-hidden="true" viewBox="0 0 100 100" className={className} style={style}>
    <circle cx="50" cy="50" r="50" fill={color} />
  </svg>
)
export const HalfCircle = ({ className = '', style, color = 'var(--color-powder)' }: P) => (
  <svg aria-hidden="true" viewBox="0 0 100 50" className={className} style={style}>
    <path d="M0 50 A50 50 0 0 1 100 50 Z" fill={color} />
  </svg>
)
