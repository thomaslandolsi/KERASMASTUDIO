import { useId, useState } from 'react'
import { Check } from 'lucide-react'
import { BIG_IDEA, type ConceptId } from '../content'
import { useReveal } from '../hooks/useReveal'
import { BrowserFrame, PhoneFrame } from './Frames'
import { MOCKS } from './mock/Mocks'
import { QuarterCircle } from './Shapes'

const TYPES: { label: string; id: ConceptId; form: string }[] = [
  { label: 'Café', id: 'lino', form: 'Café' },
  { label: 'Restaurant', id: 'alati', form: 'Restaurant' },
  { label: 'Bar', id: 'nyxta', form: 'Bar' },
]
const DEFAULT_NAMES: Record<ConceptId, string> = { lino: 'lino', alati: 'Alati', nyxta: 'Nyxta' }

/** Sends the visitor's answers to the request form, so they never type them twice. */
export function prefillRequest(detail: { business?: string; type?: string }) {
  window.dispatchEvent(new CustomEvent('kerasma:prefill', { detail }))
}

export function BigIdea() {
  const head = useReveal<HTMLDivElement>()
  const pts = useReveal<HTMLUListElement>()
  const tryRef = useReveal<HTMLDivElement>({ threshold: 0.12 })
  const [name, setName] = useState('')
  const [type, setType] = useState<ConceptId>('lino')
  const id = useId()
  const shown = name.trim() || DEFAULT_NAMES[type]
  const current = TYPES.find((t) => t.id === type)!

  return (
    <section id="idea" className="relative py-24 sm:py-32 lg:py-40" aria-labelledby="idea-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div ref={head} className="rv grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow rv-i text-ink-2">The big idea</p>
            <h2 id="idea-title" className="rv-i mt-5 text-[clamp(40px,5.6vw,88px)] font-extrabold text-navy">
              Don&apos;t imagine your <span className="whitespace-nowrap">website<span className="kdot" /></span> <span className="whitespace-nowrap">See it<span className="kdot" /></span>
            </h2>
          </div>
          <p className="rv-i text-[18px] leading-relaxed text-ink-2 lg:col-span-4 lg:col-start-9 lg:pb-3" style={{ maxWidth: '42ch' }}>
            {BIG_IDEA.lede}
          </p>
        </div>

        <ul ref={pts} className="rv mt-16 grid grid-cols-1 border-t border-navy/15 sm:mt-20 sm:grid-cols-2 lg:grid-cols-5" aria-label="What seeing it first gives you">
          {BIG_IDEA.benefits.map((b, i) => (
            <li
              key={b.title}
              className={`rv-i flex gap-4 border-b border-navy/15 py-7 sm:block sm:py-9 sm:pr-8 lg:border-b-0 lg:pr-6 ${i > 0 ? 'lg:border-l lg:pl-6' : ''}`}
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-butter text-navy" aria-hidden="true">
                <Check size={17} strokeWidth={2.6} />
              </span>
              <div>
                <h3 className="text-[clamp(19px,1.45vw,22px)] font-bold leading-[1.2] text-navy sm:mt-5">{b.title}</h3>
                <p className="mt-2 text-[15.5px] text-ink-2" style={{ maxWidth: '30ch' }}>{b.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* The one interactive moment: the visitor puts their own name into a mockup */}
        <div ref={tryRef} className="rv relative mt-20 overflow-hidden rounded-[28px] bg-navy text-cream sm:mt-28">
          <QuarterCircle className="pointer-events-none absolute -right-px -top-px w-[38%] max-w-[360px] opacity-[0.12]" color="var(--color-powder)" />
          <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="on-dark lg:col-span-4">
              <p className="eyebrow rv-i text-butter">{BIG_IDEA.tryKicker}</p>
              <h3 className="rv-i mt-4 text-[clamp(28px,2.8vw,42px)] font-extrabold">{BIG_IDEA.tryTitle}</h3>
              <p className="rv-i mt-4 text-powder-2" style={{ maxWidth: '38ch' }}>{BIG_IDEA.tryHint}</p>

              <div className="rv-i mt-8">
                <label htmlFor={`${id}-name`} className="block text-[14px] font-semibold text-cream">
                  {BIG_IDEA.tryLabel}
                </label>
                <input
                  id={`${id}-name`}
                  type="text"
                  value={name}
                  maxLength={22}
                  autoComplete="organization"
                  placeholder={BIG_IDEA.tryPlaceholder}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-[14px] border-[1.5px] border-cream/40 bg-cream/[0.06] px-4 py-3.5 text-[17px] text-cream placeholder:text-powder/70 focus:border-butter focus:outline-none focus:ring-4 focus:ring-butter/30"
                />
              </div>
              <fieldset className="rv-i mt-6">
                <legend className="text-[14px] font-semibold text-cream">{BIG_IDEA.tryTypeLabel}</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TYPES.map((t) => (
                    <label key={t.id} className="relative">
                      <input type="radio" name={`${id}-type`} value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="peer absolute opacity-0" />
                      <span className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border-[1.5px] border-cream/40 px-5 font-semibold text-cream transition-colors duration-300 hover:border-cream peer-checked:border-butter peer-checked:bg-butter peer-checked:text-navy peer-focus-visible:ring-4 peer-focus-visible:ring-butter/50">
                        {t.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="rv-i mt-8">
                <a
                  href="#request"
                  className="btn btn-primary"
                  onClick={() => prefillRequest({ business: name.trim() || undefined, type: current.form })}
                >
                  {BIG_IDEA.tryCta} <span className="arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="relative lg:col-span-8">
              <div className="rv-i relative">
                <BrowserFrame url={MOCKS[type].url} dark className="aspect-[16/10] w-full">
                  {TYPES.map((t) => {
                    const D = MOCKS[t.id].Desktop
                    return (
                      <div key={t.id} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: type === t.id ? 1 : 0 }} aria-hidden={type !== t.id}>
                        <D name={type === t.id ? shown : DEFAULT_NAMES[t.id]} />
                      </div>
                    )
                  })}
                </BrowserFrame>
                <div className="absolute -bottom-6 -right-2 w-[22%] max-w-[170px] sm:-bottom-8 sm:right-4" aria-hidden="true">
                  <PhoneFrame>
                    {TYPES.map((t) => {
                      const M = MOCKS[t.id].Mobile
                      return (
                        <div key={t.id} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: type === t.id ? 1 : 0 }}>
                          <M name={type === t.id ? shown : DEFAULT_NAMES[t.id]} />
                        </div>
                      )
                    })}
                  </PhoneFrame>
                </div>
              </div>
              <p className="sr-only">
                Showing a {current.label.toLowerCase()} concept with the name {shown}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
