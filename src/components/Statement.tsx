import { STATEMENT } from '../content'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'
import { Slogan } from './Logo'
import { Circle, HalfCircle, QuarterCircle, QuarterCircleDown } from './Shapes'

/** Full-width navy brand moment. The official shapes drift slowly around the line. */
export function Statement() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.2 })
  return (
    <section className="on-dark relative overflow-hidden bg-navy py-28 text-cream sm:py-36 lg:py-48" aria-labelledby="statement-title">
      <div ref={ref} className="rv">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Circle className="live-float absolute -right-[4vw] -top-[6vw] w-[min(30vw,380px)]" />
          <HalfCircle className="absolute -bottom-px -left-[3vw] w-[min(34vw,460px)]" color="var(--color-powder)" />
          <QuarterCircle className="live-pulse absolute bottom-[12%] right-[8%] w-[min(9vw,110px)]" color="var(--color-butter)" />
          <QuarterCircleDown className="absolute left-[10%] top-[14%] hidden w-[64px] sm:block" color="var(--color-powder)" style={{ opacity: 0.35 }} />
        </div>
        <div className="relative mx-auto max-w-[1100px] px-6 text-center">
          <p className="rv-i eyebrow text-powder">Kerasma Studio</p>
          <h2 id="statement-title" className="rv-i mt-6 text-[clamp(42px,6.6vw,108px)] font-extrabold">
            Good places deserve to be <span className="whitespace-nowrap">found<span className="kdot" /></span>
          </h2>
          <p className="rv-i mx-auto mt-8 text-[clamp(18px,1.5vw,22px)] leading-relaxed text-powder-2" style={{ maxWidth: '46ch' }}>
            {STATEMENT.body}
          </p>
          <p className="rv-i mt-12 font-display text-[clamp(26px,2.6vw,40px)] font-extrabold tracking-[-0.04em] text-butter">
            <Slogan />
          </p>
          <div className="rv-i mt-10">
            <Button />
          </div>
        </div>
      </div>
    </section>
  )
}
