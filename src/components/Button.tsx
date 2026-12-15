import { CTA } from '../content'

type Props = {
  href?: string
  children?: React.ReactNode
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'sm'
  className?: string
  onClick?: () => void
}

/** Primary CTA: butter pill with a navy wipe on hover. Defaults to the free-mockup CTA. */
export function Button({ href = '#request', children, variant = 'primary', size = 'md', className = '', onClick }: Props) {
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${size === 'sm' ? 'btn-sm' : ''} ${className}`
  const label = children ?? (
    <>
      {CTA} <span className="arrow" aria-hidden="true">↗</span>
    </>
  )
  return (
    <a href={href} className={cls} onClick={onClick}>
      {label}
    </a>
  )
}
