import { useId, useState } from 'react'
import { BIG_IDEA, type ConceptId } from '../content'
import { Button } from './Button'
import { SlidingPill } from './SlidingPill'
import { useReveal } from '../hooks/useReveal'
import { BrowserFrame, PhoneFrame } from './Frames'
import { MOCKS } from './mock/Mocks'

const TYPES = BIG_IDEA.tryTypes
const DEFAULT_NAMES: Record<ConceptId, string> = { lino: 'lino', alati: 'Alati', nyxta: 'Nyxta' }

/** Sends the visitor's answers to the request form, so they never type them twice. */
export function prefillRequest(detail: { business?: string; type?: string }) {
  window.dispatchEvent(new CustomEvent('kerasma:prefill', { detail }))
}

export function BigIdea() {
  const tryRef = useReveal<HTMLDivElement>({ threshold: 0.12 })
  const [name, setName] = useState('')
  const [type, setType] = useState<ConceptId>('lino')
  const id = useId()
  const shown = name.trim() || DEFAULT_NAMES[type]
  const current = TYPES.find((t) => t.id === type)!

  return (
    <section id="idea" className="relative py-20 sm:py-28 lg:py-32" aria-labelledby="idea-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        {/* The one interactive moment: the visitor puts their own name into a mockup */}
        <div ref={tryRef} className="rv relative overflow-hidden rounded-[28px] bg-navy text-cream">
          <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="on-dark lg:col-span-4">
              <p className="eyebrow rv-i text-butter">{BIG_IDEA.tryKicker}</p>
              <h2 id="idea-title" className="rv-i mt-4 text-[clamp(30px,3vw,46px)] font-extrabold">{BIG_IDEA.tryTitle}</h2>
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
                <div className="relative mt-2 flex rounded-full border-[1.5px] border-cream/40 p-1 sm:inline-flex">
                  <SlidingPill active={TYPES.findIndex((t) => t.id === type)} className="inset-y-1 bg-butter" />
                  {TYPES.map((t) => (
                    <label key={t.id} data-tab className="relative flex-auto">
                      <input type="radio" name={`${id}-type`} value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="peer absolute opacity-0" />
                      <span className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-3 font-semibold text-cream transition-colors duration-[250ms] peer-checked:text-navy sm:px-5 peer-focus-visible:ring-4 peer-focus-visible:ring-butter/50">
                        {t.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="rv-i mt-8">
                <Button onClick={() => prefillRequest({ business: name.trim() || undefined, type: current.form })}>
                  {BIG_IDEA.tryCta} <span className="arrow" aria-hidden="true">↗</span>
                </Button>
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
                {BIG_IDEA.tryShowing(current.label, shown)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
