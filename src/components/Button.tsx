import { useRef } from 'react'
import { CTA } from '../content'
import { useMagnetic } from '../hooks/useMagnetic'

type Props = {
  href?: string
  children?: React.ReactNode
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'sm'
  className?: string
  onClick?: () => void
}

/** Primary CTA: butter pill with a navy wipe on hover, leaning towards the mouse. Defaults to the free-mockup CTA. */
export function Button({ href = '#request', children, variant = 'primary', size = 'md', className = '', onClick }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  useMagnetic(ref, variant === 'primary' && size === 'md')
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${size === 'sm' ? 'btn-sm' : ''} ${className}`
  const label = children ?? (
    <>
      {CTA} <span className="arrow" aria-hidden="true">↗</span>
    </>
  )
  return (
    <a ref={ref} href={href} className={cls} onClick={onClick}>
      <span className="btn-label">{label}</span>
    </a>
  )
}
