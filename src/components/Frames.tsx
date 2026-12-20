import { forwardRef } from 'react'

/**
 * Browser window chrome. Content inside is a size container, so the mock sites
 * (sized in cqw) render natively at whatever size the frame is.
 */
export const BrowserFrame = forwardRef<HTMLDivElement, { url: string; children: React.ReactNode; className?: string; style?: React.CSSProperties; dark?: boolean }>(
  function BrowserFrame({ url, children, className = '', style, dark }, ref) {
    return (
      <div ref={ref} className={`flex flex-col overflow-hidden ${className}`} style={{ borderRadius: 14, background: dark ? '#1d2836' : '#fffdf8', boxShadow: 'var(--shadow-float)', ...style }}>
        <div className="flex shrink-0 items-center gap-3 px-4" style={{ height: 38, borderBottom: `1px solid ${dark ? 'rgba(255,255,255,.06)' : 'rgba(23,43,69,.08)'}` }} aria-hidden="true">
          <span className="flex gap-1.5">
            <i className="block h-[10px] w-[10px] rounded-full" style={{ background: '#E8836F' }} />
            <i className="block h-[10px] w-[10px] rounded-full" style={{ background: 'var(--color-butter)' }} />
            <i className="block h-[10px] w-[10px] rounded-full" style={{ background: 'var(--color-powder)' }} />
          </span>
          <span className="mx-auto flex h-[24px] min-w-0 max-w-[60%] flex-1 items-center justify-center truncate rounded-full px-3 text-[12px]" style={{ background: dark ? 'rgba(255,255,255,.06)' : 'rgba(23,43,69,.05)', color: dark ? '#c9d3dd' : 'var(--color-ink-2)' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mr-1.5 shrink-0"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            <span className="truncate">{url}</span>
          </span>
          <span className="w-[42px]" />
        </div>
        <div className="relative min-h-0 flex-1" style={{ containerType: 'inline-size' }}>
          {children}
        </div>
      </div>
    )
  },
)

/** A phone with a thin bezel. Width drives everything; height follows 19.5:9. */
export const PhoneFrame = forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string; style?: React.CSSProperties }>(
  function PhoneFrame({ children, className = '', style }, ref) {
    return (
      <div ref={ref} className={`relative ${className}`} style={{ aspectRatio: '9 / 19.5', borderRadius: '15% / 7%', background: '#0f1a28', padding: '3.2%', boxShadow: 'var(--shadow-float)', ...style }}>
        <div className="relative h-full w-full overflow-hidden" style={{ borderRadius: '12% / 5.6%', clipPath: 'inset(0 round 12% / 5.6%)', containerType: 'inline-size' }}>
          {children}
          <span aria-hidden="true" className="absolute left-1/2 top-[1.4%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full" style={{ background: '#0f1a28' }} />
        </div>
      </div>
    )
  },
)
