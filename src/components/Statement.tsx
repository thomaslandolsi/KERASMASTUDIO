import { STATEMENT } from '../content'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'
import { Slogan } from './Logo'
import { Circle, HalfCircle } from './Shapes'
import { asset } from './mock/Mocks'

/**
 * Navy brand moment with the one full photograph outside the portfolio:
 * a café terrace in a stone lane, the kind of place the line is about.
 */
export function Statement() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.15 })
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-cream" aria-labelledby="statement-title">
      <div ref={ref} className="rv grid grid-cols-1 lg:grid-cols-2">
        <figure className="rv-img relative m-0 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[760px]">
          <img
            src={asset('storefront.jpg')}
            srcSet={`${asset('storefront-960.jpg')} 960w, ${asset('storefront.jpg')} 1920w`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt="A small café with its door open onto a stone lane, chairs and tables outside"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: '38% 60%' }}
          />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,43,69,0)_55%,rgba(23,43,69,.55))] lg:bg-[linear-gradient(90deg,rgba(23,43,69,0)_70%,rgba(23,43,69,.45))]" />
          <HalfCircle className="pointer-events-none absolute -bottom-px left-[6%] w-[min(38vw,300px)]" color="var(--color-powder)" />
        </figure>

        <div className="relative flex items-center px-6 py-20 sm:px-10 sm:py-24 lg:px-[max(48px,5vw)] lg:py-28">
          <Circle className="live-float pointer-events-none absolute -right-[7vw] -top-[10vw] w-[min(24vw,300px)]" />
          <div className="relative">
            <p className="rv-i eyebrow text-powder">Kerasma Studio</p>
            <h2 id="statement-title" className="rv-i mt-6 text-[clamp(46px,6.4vw,108px)] font-extrabold leading-[0.95]">
              Good places deserve to be <span className="whitespace-nowrap">found<span className="kdot" /></span>
            </h2>
            <p className="rv-i mt-8 text-[clamp(18px,1.4vw,21px)] leading-relaxed text-powder-2" style={{ maxWidth: '40ch' }}>
              {STATEMENT.body}
            </p>
            <p className="rv-i mt-10 font-display text-[clamp(26px,2.4vw,38px)] font-extrabold tracking-[-0.04em] text-butter">
              <Slogan />
            </p>
            <div className="rv-i mt-9">
              <Button />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
