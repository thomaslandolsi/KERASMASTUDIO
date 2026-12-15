import { useState } from 'react'
import { Plus } from 'lucide-react'
import { CONTACT_EMAIL, FAQ } from '../content'
import { useReveal } from '../hooks/useReveal'
import { Mixed } from './Mixed'

export function Faq() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.08 })
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative py-24 sm:py-32 lg:py-40" aria-labelledby="faq-title">
      <div ref={ref} className="rv mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-[max(24px,4.2vw)]">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
            <p className="eyebrow rv-i text-ink-2">FAQ</p>
            <h2 id="faq-title" className="rv-i mt-5 text-[clamp(34px,3.6vw,56px)] font-extrabold text-navy"><Mixed text={FAQ.title} light="Before we" /></h2>
            <p className="rv-i mt-6 text-[17px] text-ink-2">
              Another question? Write to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-link font-semibold text-navy">{CONTACT_EMAIL}</a>
            </p>
          </div>
        </div>
        <ul className="lg:col-span-8 lg:col-start-5">
          {FAQ.items.map((it, i) => {
            const isOpen = open === i
            return (
              <li key={it.q} className={`rv-i border-b border-navy/15 ${isOpen ? 'acc-open' : ''}`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-b-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-p-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="focus-navy flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(19px,1.6vw,23px)] font-bold tracking-[-0.02em] text-navy"
                  >
                    {it.q}
                    <span className="acc-icon inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-2" aria-hidden="true">
                      <Plus size={19} />
                    </span>
                  </button>
                </h3>
                <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className="acc-panel" inert={!isOpen}>
                  <div>
                    <p className="pb-7 pr-14 text-[17px] text-ink-2" style={{ maxWidth: '62ch' }}>{it.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
