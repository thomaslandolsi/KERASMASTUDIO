import { Check } from 'lucide-react'
import { FINAL } from '../content'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'
import { asset } from './mock/Mocks'
import { Circle, HalfCircle } from './Shapes'

export function FinalCta() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.15 })
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 lg:py-40" aria-labelledby="final-title">
      <div ref={ref} className="rv mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-[max(24px,4.2vw)]">
        <div className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <div className="rv-img relative aspect-[4/3.4] overflow-hidden rounded-[18px]" style={{ borderTopLeftRadius: 'min(30vw, 300px)' }}>
            <img
              src={asset('storefront.jpg')}
              srcSet={`${asset('storefront-960.jpg')} 960w, ${asset('storefront.jpg')} 1920w`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="A small café on an old town street at golden hour, warm light inside, tables on the pavement"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <Circle className="live-float absolute -bottom-8 -left-6 w-24 sm:w-32" />
          <HalfCircle className="absolute -right-3 -top-6 w-28 rotate-180 sm:w-36" color="var(--color-powder)" />
        </div>
        <div className="lg:col-span-6 lg:row-start-1">
          <p className="eyebrow rv-i text-ink-2">Your free mockup</p>
          <h2 id="final-title" className="rv-i mt-5 text-[clamp(44px,6vw,96px)] font-extrabold text-navy">
            Your place deserves to be <span className="whitespace-nowrap">seen<span className="kdot" /></span>
          </h2>
          <p className="rv-i mt-7 text-[19px] leading-relaxed text-ink-2" style={{ maxWidth: '40ch' }}>{FINAL.body}</p>
          <div className="rv-i mt-9">
            <Button />
          </div>
          <p className="rv-i mt-5 flex items-center gap-2 text-[15px] font-medium text-ink-2">
            <Check size={16} strokeWidth={2.6} className="text-navy" aria-hidden="true" /> {FINAL.reassurance}
          </p>
        </div>
      </div>
    </section>
  )
}
