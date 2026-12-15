import { DIFFERENT, FOUNDER } from '../content'
import { asset } from './mock/Mocks'
import { useReveal } from '../hooks/useReveal'
import { Mixed } from './Mixed'

/** About Kerasma: an editorial grid on powder blue. */
export function Different() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.1 })
  return (
    <section id="about" className="relative overflow-hidden bg-powder py-24 sm:py-32 lg:py-40" aria-labelledby="about-title">
      <div ref={ref} className="rv mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <p className="eyebrow rv-i text-navy lg:col-span-3">{DIFFERENT.kicker}</p>
          <div className="lg:col-span-9">
            <h2 id="about-title" className="rv-i text-[clamp(40px,5.4vw,84px)] font-extrabold text-navy">
              <Mixed text={DIFFERENT.title} light={DIFFERENT.titleLight} />
            </h2>
            <p className="rv-i mt-6 text-[clamp(19px,1.5vw,22px)] leading-relaxed text-navy" style={{ maxWidth: '50ch' }}>{DIFFERENT.lede}</p>
            <p className="rv-i mt-4 text-[17px] text-navy/85" style={{ maxWidth: '50ch' }}>{DIFFERENT.focus}</p>
            <p className="rv-i mt-8 inline-flex items-start gap-3 rounded-[18px] bg-cream/55 px-4 py-2 text-[15px] font-semibold text-navy sm:rounded-full">
              <span className="mt-[0.5em] inline-block h-2 w-2 shrink-0 rounded-full bg-navy" aria-hidden="true" />
              {DIFFERENT.based}
            </p>
          </div>
        </div>
        <div className="mt-16 grid border-t border-navy/25 sm:mt-24 md:grid-cols-2">
          {DIFFERENT.items.map((it, i) => (
            <div
              key={it.n}
              className={`rv-i border-b border-navy/25 py-10 md:py-14 ${i % 2 === 0 ? 'md:border-r md:pr-12' : 'md:pl-12'}`}
            >
              <h3 className="text-[clamp(24px,2.3vw,34px)] font-extrabold text-navy">
                <span className="mr-3 font-display text-[0.55em] font-bold tracking-normal text-navy/60">{it.n}</span>
                {it.title}
              </h3>
              <p className="mt-3 text-[17px] text-navy/85" style={{ maxWidth: '40ch' }}>{it.text}</p>
            </div>
          ))}
        </div>

        {/* Founder introduction: renders only once FOUNDER in content.ts holds real details. */}
        {FOUNDER && (
          <figure className="rv-i mt-16 grid grid-cols-1 items-center gap-8 border-b border-navy/25 pb-14 sm:mt-24 md:grid-cols-[auto_1fr] md:gap-12">
            {FOUNDER.photo && (
              <img src={asset(FOUNDER.photo)} alt={`${FOUNDER.name}, ${FOUNDER.role}`} loading="lazy" className="h-40 w-40 rounded-full object-cover" />
            )}
            <div>
              <blockquote className="text-[clamp(20px,1.8vw,26px)] font-medium leading-snug text-navy" style={{ maxWidth: '54ch' }}>{FOUNDER.text}</blockquote>
              <figcaption className="mt-5 text-[15px] text-navy">
                <b>{FOUNDER.name}</b> · {FOUNDER.role}
              </figcaption>
            </div>
          </figure>
        )}
      </div>
    </section>
  )
}
