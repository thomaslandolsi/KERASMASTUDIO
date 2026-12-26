import { PROOF } from '../content'
import { Mixed } from './Mixed'
import { useReveal } from '../hooks/useReveal'

/** Three published survey figures. Real sources only: never add a Kerasma result that did not happen. */
export function Proof() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="proof" className="relative pt-24 sm:pt-32 lg:pt-40" aria-labelledby="proof-title">
      <div ref={ref} className="rv mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-[max(24px,4.2vw)]">
        <h2 id="proof-title" className="rv-i text-[clamp(34px,3.7vw,58px)] font-extrabold text-navy lg:col-span-5">
          <Mixed text={PROOF.title} dots />
        </h2>
        <div className="lg:col-span-7">
          <ul className="border-t border-navy/15">
            {PROOF.stats.map((s) => (
              <li key={s.value} className="rv-i grid grid-cols-1 gap-x-10 gap-y-2 border-b border-navy/15 py-7 sm:grid-cols-[minmax(190px,0.8fr)_1fr] sm:items-center sm:py-8">
                <span className="font-display text-[clamp(60px,6.4vw,100px)] font-extrabold leading-none tracking-[-0.04em] text-navy">{s.value}</span>
                <p className="text-[18px] leading-snug text-ink-2" style={{ maxWidth: '34ch' }}>
                  {s.text}
                  <sup className="ml-0.5 text-[11px]">{s.src}</sup>
                </p>
              </li>
            ))}
          </ul>
          <p className="rv-i mt-5 text-[14px] text-ink-2">
            {PROOF.sourceLabel}{' '}
            {PROOF.sources.map((s, i) => (
              <span key={s.n} className="whitespace-nowrap">
                {i > 0 && ' · '}
                <sup className="mr-0.5 text-[10px]">{s.n}</sup>
                <a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-navy">{s.label}</a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
