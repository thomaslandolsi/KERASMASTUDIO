import { ABOUT, FOUNDER } from '../content'
import { useReveal } from '../hooks/useReveal'
import { Circle, HalfCircle } from './Shapes'
import { Mixed } from './Mixed'
import { asset } from './mock/Mocks'

/**
 * Who Kerasma is, on navy, beside the one full photograph outside the portfolio:
 * a café terrace in a stone lane, the kind of place the line is about.
 */
export function About() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.15 })
  return (
    <section id="about" className="on-dark relative overflow-hidden bg-navy text-cream" aria-labelledby="about-title">
      <div ref={ref} className="rv grid grid-cols-1 lg:grid-cols-2">
        <figure className="rv-img relative m-0 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[640px]">
          <img
            src={asset('storefront.jpg')}
            srcSet={`${asset('storefront-960.jpg')} 960w, ${asset('storefront.jpg')} 1920w`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={ABOUT.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: '38% 60%' }}
          />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,43,69,0)_55%,rgba(23,43,69,.55))] lg:bg-[linear-gradient(90deg,rgba(23,43,69,0)_70%,rgba(23,43,69,.45))]" />
          <HalfCircle className="pointer-events-none absolute -bottom-px left-[6%] w-[min(38vw,300px)]" color="var(--color-powder)" />
        </figure>

        <div className="relative flex items-center px-6 py-16 sm:px-10 sm:py-24 lg:px-[max(48px,5vw)]">
          <Circle className="live-float pointer-events-none absolute -right-[7vw] -top-[10vw] w-[min(24vw,300px)]" />
          <div className="relative">
            <p className="rv-i eyebrow text-powder">{ABOUT.kicker}</p>
            <h2 id="about-title" className="rv-i mt-6 text-[clamp(42px,5.2vw,88px)] font-extrabold leading-[0.97]">
              <Mixed text={ABOUT.title} dots />
            </h2>
            <p className="rv-i mt-8 text-[clamp(18px,1.4vw,21px)] leading-relaxed text-powder-2" style={{ maxWidth: '42ch' }}>
              {ABOUT.body}
            </p>
            {/* Renders only once FOUNDER in content.en.ts holds real details. */}
            {FOUNDER && (
              <figure className="rv-i mt-10 flex items-start gap-5 border-t border-cream/15 pt-8">
                {FOUNDER.photo && (
                  <img src={asset(FOUNDER.photo)} alt={`${FOUNDER.name}, ${FOUNDER.role}`} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover" />
                )}
                <div>
                  <blockquote className="text-[17px] text-cream" style={{ maxWidth: '44ch' }}>{FOUNDER.text}</blockquote>
                  <figcaption className="mt-3 text-[15px] text-powder-2"><b>{FOUNDER.name}</b> · {FOUNDER.role}</figcaption>
                </div>
              </figure>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
