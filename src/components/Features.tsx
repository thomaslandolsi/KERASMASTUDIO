import { Calendar, Clock, Images, Mail, Map, MenuSquare, Palette, Search, Smartphone, Zap } from 'lucide-react'
import { FEATURES } from '../content'
import { useReveal } from '../hooks/useReveal'

const Instagram = (p: { size?: number; className?: string }) => (
  <svg width={p.size ?? 24} height={p.size ?? 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  palette: Palette, smartphone: Smartphone, menu: MenuSquare, calendar: Calendar, mail: Mail, map: Map,
  clock: Clock, images: Images, search: Search, instagram: Instagram, zap: Zap,
}

export function Features() {
  const head = useReveal<HTMLDivElement>()
  const grid = useReveal<HTMLUListElement>({ threshold: 0.08 })
  return (
    <section id="features" className="relative py-24 sm:py-32 lg:py-40" aria-labelledby="features-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div ref={head} className="rv mx-auto max-w-[900px] text-center">
          <p className="eyebrow rv-i text-ink-2">Features</p>
          <h2 id="features-title" className="rv-i mt-5 text-[clamp(36px,4.6vw,72px)] font-extrabold text-navy">
            {FEATURES.title}
          </h2>
          <p className="rv-i mx-auto mt-6 text-[18px] text-ink-2" style={{ maxWidth: '50ch' }}>{FEATURES.lede}</p>
        </div>
        <ul ref={grid} className="rv mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-navy/12 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.items.map((f) => {
            const Icon = ICONS[f.icon]
            return (
              <li key={f.title} className="rv-i group flex items-start gap-4 bg-cream px-5 py-5 transition-colors duration-500 hover:bg-[#fbf9f4] sm:block sm:p-8">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-2 sm:h-12 sm:w-12 text-navy transition-[background-color,transform] duration-500 group-hover:-rotate-6 group-hover:bg-butter" style={{ transitionTimingFunction: 'var(--ease-out-soft)' }}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-navy sm:mt-6 sm:text-[19px]">{f.title}</h3>
                  <p className="mt-1 text-[15px] text-ink-2 sm:mt-2 sm:text-[15.5px]">{f.text}</p>
                </div>
              </li>
            )
          })}
          <li className="rv-i flex flex-col justify-between bg-navy p-6 text-cream sm:p-8">
            <p className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em]">Not sure what you need?</p>
            <a href="#request" className="text-link mt-6 w-fit font-semibold text-butter">Start with the free mockup ↗</a>
          </li>
        </ul>
        <p className="mt-6 text-center text-[14.5px] text-ink-2">{FEATURES.footnote}</p>
      </div>
    </section>
  )
}
