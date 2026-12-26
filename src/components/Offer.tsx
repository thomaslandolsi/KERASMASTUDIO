import { OFFER } from '../content'
import { Mixed } from './Mixed'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

/** How it works: three steps, then the entry price of the complete website. */
export function Offer() {
  const steps = useReveal<HTMLDivElement>()
  const price = useReveal<HTMLDivElement>({ threshold: 0.2 })
  const P = OFFER.price
  return (
    <section id="how" className="relative overflow-hidden bg-cream-2 py-20 sm:py-28 lg:py-32" aria-labelledby="offer-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div ref={steps} className="rv">
          <p className="eyebrow rv-i text-ink-2">{OFFER.kicker}</p>
          <h2 id="offer-title" className="rv-i mt-5 text-[clamp(38px,4.6vw,72px)] font-extrabold text-navy">
            <Mixed text={OFFER.title} light={OFFER.titleLight} block dots />
          </h2>
          <ol className="mt-12 grid grid-cols-1 border-t-[1.5px] border-navy sm:mt-16 md:grid-cols-3">
            {OFFER.items.map((it, i) => (
              <li
                key={it.n}
                className={`rv-i grid grid-cols-[66px_1fr] border-b border-navy/20 py-7 md:block md:py-10 ${i > 0 ? 'md:border-l md:pl-8 lg:pl-10' : ''} ${i < 2 ? 'md:pr-8 lg:pr-10' : ''}`}
              >
                <span className="row-span-2 font-display text-[38px] font-extrabold leading-none tracking-[-0.05em] text-navy md:text-[clamp(44px,4.4vw,68px)]" aria-hidden="true">
                  {it.n}
                  <span className="kdot" />
                </span>
                <h3 className="text-[clamp(21px,1.7vw,26px)] font-bold text-navy md:mt-6">{it.title}</h3>
                <p className="mt-3 text-[17px] text-ink-2" style={{ maxWidth: '34ch' }}>{it.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-7 flex items-start gap-3 text-[15.5px] text-ink-2" style={{ maxWidth: '78ch' }}>
            <span className="mt-[9px] inline-block h-2 w-2 shrink-0 rounded-full bg-butter" aria-hidden="true" />
            {OFFER.note}
          </p>
        </div>

        {/* Entry price: reassures without turning the page into a price list. */}
        <div ref={price} className="rv mt-14 grid grid-cols-1 gap-x-10 gap-y-7 border-t-[1.5px] border-navy pt-10 sm:mt-20 sm:pt-12 lg:grid-cols-12 lg:items-center">
          <h3 className="rv-i text-[clamp(26px,2.4vw,36px)] font-extrabold text-navy lg:col-span-4" style={{ maxWidth: '14ch' }}>{P.title}</h3>
          <p className="rv-i flex items-baseline gap-3 text-navy lg:col-span-4" aria-label={P.aria}>
            <span className="text-[17px] font-semibold text-ink-2" aria-hidden="true">{P.from}</span>
            <span className="font-display text-[clamp(52px,5.4vw,84px)] font-extrabold leading-none tracking-[-0.045em] whitespace-nowrap" aria-hidden="true">
              {P.amount}
              <span className="kdot" />
            </span>
          </p>
          <div className="rv-i lg:col-span-4">
            <p className="text-[17px] text-navy">{P.text}</p>
            <p className="mt-2 text-[14.5px] text-ink-2">{P.note}</p>
            <Button className="mt-6" />
          </div>
        </div>
      </div>
    </section>
  )
}
