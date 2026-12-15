/**
 * Official Kerasma Studio wordmark, rebuilt for the web from "Logo final.pdf":
 * lowercase "kerasma" in Montserrat ExtraBold, tight tracking, butter-yellow dot
 * on the baseline, and "STUDIO" small and widely spaced on the same baseline.
 * Proportions measured against the PDF; size it with font-size on the wrapper.
 */
export function Logo({ tone = 'navy', className = '' }: { tone?: 'navy' | 'cream'; className?: string }) {
  const color = tone === 'navy' ? 'text-navy' : 'text-cream'
  return (
    <span role="img" aria-label="Kerasma Studio" className={`inline-flex items-baseline whitespace-nowrap leading-none ${color} ${className}`}>
      <span aria-hidden="true" className="font-display font-extrabold" style={{ letterSpacing: '-0.052em' }}>
        kerasma
      </span>
      <span
        aria-hidden="true"
        className="inline-block rounded-full bg-butter"
        style={{ width: '0.205em', height: '0.205em', marginLeft: '0.045em' }}
      />
      <span
        aria-hidden="true"
        className="font-display font-medium"
        style={{ fontSize: '0.168em', letterSpacing: '0.42em', marginLeft: '0.95em' }}
      >
        STUDIO
      </span>
    </span>
  )
}

/** The round "k." monogram from the identity sheet. */
export function Monogram({ bg = 'navy', size = 44 }: { bg?: 'navy' | 'butter' | 'powder'; size?: number }) {
  const bgc = { navy: 'bg-navy text-cream', butter: 'bg-butter text-navy', powder: 'bg-powder text-navy' }[bg]
  const dot = bg === 'navy' ? 'bg-butter' : 'bg-navy'
  return (
    <span aria-hidden="true" className={`inline-flex items-center justify-center rounded-full ${bgc}`} style={{ width: size, height: size }}>
      <span className="inline-flex items-baseline font-display font-extrabold leading-none" style={{ fontSize: size * 0.56, letterSpacing: '-0.05em', transform: 'translate(2%, -4%)' }}>
        k<span className={`inline-block rounded-full ${dot}`} style={{ width: '0.2em', height: '0.2em', marginLeft: '0.04em' }} />
      </span>
    </span>
  )
}

/** "Get found. Get full." with the logo's yellow dot as the full stops. */
export function Slogan({ className = '' }: { className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">Get found. Get full.</span>
      <span aria-hidden="true">
        <span className="hw">Get found<span className="kdot" /></span> <span className="hw">Get full<span className="kdot" /></span>
      </span>
    </span>
  )
}
