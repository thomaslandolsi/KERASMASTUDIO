import { HERO, OFFER } from '../content'
import { Mixed } from './Mixed'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

/** What the free mockup includes: an editorial 2x2 of numbered promises, no cards. */
export function Offer() {
  const head = useReveal<HTMLDivElement>()
  const list = useReveal<HTMLOListElement>({ threshold: 0.15 })
  const price = useReveal<HTMLDivElement>({ threshold: 0.2 })
  const P = OFFER.price
  return (
    <section id="how" className="relative overflow-hidden bg-cream-2 py-24 sm:py-32 lg:py-40" aria-labelledby="offer-title">
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div ref={head} className="rv lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
              <p className="eyebrow rv-i text-ink-2">{OFFER.kicker}</p>
              <h2 id="offer-title" className="rv-i mt-5 text-[clamp(38px,4.6vw,72px)] font-extrabold text-navy">
                <Mixed text={OFFER.title} light={OFFER.titleLight} block dots />
              </h2>
              <p className="rv-i mt-6 text-[18px] text-ink-2" style={{ maxWidth: '38ch' }}>{OFFER.lede}</p>
              <div className="rv-i mt-9 flex flex-col items-start gap-4">
                <Button />
                <p className="text-[15.5px] font-medium text-ink-2">{HERO.reassurance}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol ref={list} className="rv grid grid-cols-1 border-t-[1.5px] border-navy sm:grid-cols-2">
              {OFFER.items.map((it, i) => (
                <li
                  key={it.n}
                  className={`rv-i grid grid-cols-[auto_1fr] gap-x-5 border-b border-navy/20 py-8 sm:block sm:py-12 ${i % 2 === 0 ? 'sm:border-r sm:pr-10' : 'sm:pl-10'}`}
                >
                  <span className="row-span-2 block w-[66px] font-display text-[38px] font-extrabold leading-none tracking-[-0.05em] text-navy sm:w-auto sm:text-[clamp(44px,4.4vw,68px)]" aria-hidden="true">
                    {it.n}
                    <span className="kdot" />
                  </span>
                  <h3 className="text-[clamp(21px,1.7vw,26px)] font-bold text-navy sm:mt-6">{it.title}</h3>
                  <p className="mt-3 text-[16.5px] text-ink-2" style={{ maxWidth: '34ch' }}>{it.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 flex items-start gap-3 text-[15.5px] text-ink-2" style={{ maxWidth: '64ch' }}>
              <span className="mt-[7px] inline-block h-2 w-2 shrink-0 rounded-full bg-butter" aria-hidden="true" />
              {OFFER.note}
            </p>
          </div>
        </div>

        {/* Entry price: reassures without turning the page into a price list. */}
        <div ref={price} className="rv mt-20 grid grid-cols-1 gap-x-10 gap-y-8 border-t-[1.5px] border-navy pt-10 sm:mt-24 sm:pt-12 lg:grid-cols-12" aria-labelledby="price-title">
          <div className="lg:col-span-5">
            <p className="eyebrow rv-i text-ink-2">{P.kicker}</p>
            <h3 id="price-title" className="rv-i mt-4 text-[clamp(26px,2.4vw,36px)] font-extrabold text-navy" style={{ maxWidth: '18ch' }}>{P.title}</h3>
          </div>
          <p className="rv-i flex items-baseline gap-3 text-navy lg:col-span-3" aria-label={P.aria}>
            <span className="text-[17px] font-semibold text-ink-2" aria-hidden="true">{P.from}</span>
            <span className="font-display text-[clamp(52px,5.4vw,84px)] font-extrabold leading-none tracking-[-0.045em] whitespace-nowrap" aria-hidden="true">
              {P.amount}
              <span className="kdot" />
            </span>
          </p>
          <div className="rv-i lg:col-span-4">
            <p className="text-[17px] text-navy">{P.text}</p>
            <p className="mt-2 text-[14.5px] text-ink-2">{P.note}</p>
            <p className="mt-6 text-[16px] font-semibold text-navy">{P.lead}</p>
            <Button className="mt-4" />
          </div>
        </div>
      </div>
    </section>
  )
}
