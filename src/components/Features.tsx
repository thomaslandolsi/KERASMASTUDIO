import { useState } from 'react'
import { FEATURES } from '../content'
import { useReveal } from '../hooks/useReveal'
import { PhoneFrame } from './Frames'
import { asset } from './mock/Mocks'
import { Mixed } from './Mixed'

type Callout = (typeof FEATURES.callouts)[number]

/** Lino's mobile homepage, scrolled to the practical part: hours, menu, map, booking. */
function LinoPractical() {
  const ink = '#2E2119'
  const line = '1px solid rgba(46,33,25,.12)'
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: '#F3EDE2', color: ink, fontFamily: '"DM Sans Variable", sans-serif' }} aria-hidden="true">
      {/* 0 to 30%: header */}
      <div className="relative" style={{ height: '30%' }}>
        <img src={asset('lino-table-960.jpg')} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: '50% 60%' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(30,20,14,.55), rgba(30,20,14,.05) 45%, rgba(30,20,14,.6))' }} />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: '9cqw 6cqw 0', color: '#F7F1E6' }}>
          <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: '9cqw', lineHeight: 1 }}>lino</span>
          <span className="flex flex-col" style={{ gap: '1.4cqw' }}>
            <span style={{ width: '6cqw', height: 2, background: '#F7F1E6' }} />
            <span style={{ width: '6cqw', height: 2, background: '#F7F1E6' }} />
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0" style={{ padding: '0 6cqw 5cqw', color: '#F7F1E6', fontFamily: '"Instrument Serif", serif', fontSize: '9.5cqw', lineHeight: 1 }}>
          Slow coffee, <em>poured with care.</em>
        </div>
      </div>
      {/* 30 to 40%: hours */}
      <div className="flex items-center justify-between" style={{ height: '10%', padding: '0 6cqw', borderBottom: line }}>
        <span className="flex items-center" style={{ gap: '2.4cqw', fontSize: '3.6cqw' }}>
          <span className="rounded-full" style={{ width: '2.2cqw', height: '2.2cqw', background: '#7A9A62' }} />
          <span><b>Open now</b> · until 16:00</span>
        </span>
        <span style={{ fontSize: '3.1cqw', opacity: 0.6 }}>Every day</span>
      </div>
      {/* 40 to 61%: menu */}
      <div style={{ height: '21%', padding: '4.5cqw 6cqw 0' }}>
        <div className="flex items-baseline justify-between">
          <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: '7.4cqw', lineHeight: 1 }}>Menu</span>
          <span style={{ fontSize: '3cqw', color: '#A8703C', fontWeight: 600 }}>Coffee · Bakery · Brunch</span>
        </div>
        {['Flat white', 'Filter of the day', 'Cardamom bun'].map((m) => (
          <div key={m} className="flex items-center justify-between" style={{ fontSize: '3.5cqw', padding: '2.2cqw 0', borderBottom: line }}>
            <span>{m}</span>
            <span style={{ width: '9cqw', height: '1.2cqw', borderRadius: 9, background: 'rgba(46,33,25,.14)' }} />
          </div>
        ))}
      </div>
      {/* 61 to 80%: map */}
      <div style={{ height: '19%', padding: '2.5cqw 6cqw' }}>
        <div className="relative h-full overflow-hidden" style={{ borderRadius: '4cqw', background: '#E7DCC8' }}>
          <svg viewBox="0 0 200 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <path d="M-5 62 C40 55 70 70 120 52 S190 30 210 36" stroke="#F7F1E6" strokeWidth="7" fill="none" />
            <path d="M58 -5 L74 95 M140 -5 L128 95 M-5 22 L210 30" stroke="#F7F1E6" strokeWidth="4" fill="none" />
            <path d="M-5 84 L210 76" stroke="#CFC0A6" strokeWidth="3" fill="none" />
            <rect x="84" y="8" width="34" height="16" rx="3" fill="#D8CBB3" />
            <rect x="150" y="44" width="40" height="22" rx="3" fill="#D8CBB3" />
          </svg>
          <span className="absolute flex items-center justify-center rounded-full" style={{ left: '46%', top: '30%', width: '7cqw', height: '7cqw', background: '#C98B4E', boxShadow: '0 0 0 2.2cqw rgba(201,139,78,.22)' }}>
            <span className="rounded-full" style={{ width: '2.4cqw', height: '2.4cqw', background: '#FFF8EE' }} />
          </span>
          <span className="absolute" style={{ left: '4cqw', bottom: '3cqw', fontSize: '3cqw', background: 'rgba(247,241,230,.92)', borderRadius: 99, padding: '1.2cqw 3cqw' }}>
            <b>Old Town</b> · 2 min from the square
          </span>
        </div>
      </div>
      {/* 80 to 94%: actions */}
      <div className="flex items-center" style={{ height: '14%', padding: '0 6cqw', gap: '2.6cqw', fontSize: '3.7cqw', fontWeight: 600 }}>
        <span className="flex-1 text-center" style={{ background: '#C98B4E', color: '#FFF8EE', borderRadius: 99, padding: '3.4cqw 0' }}>Book a table</span>
        <span className="flex-1 text-center" style={{ border: '1px solid rgba(46,33,25,.35)', borderRadius: 99, padding: '3.4cqw 0' }}>Call us</span>
      </div>
    </div>
  )
}

function Marker({ c, active, onHover }: { c: Callout; active: boolean; onHover: (n: number | null) => void }) {
  return (
    <span
      onMouseEnter={() => onHover(c.n)}
      onMouseLeave={() => onHover(null)}
      className={`feat-marker absolute z-10 flex h-[26px] w-[26px] -translate-y-1/2 items-center justify-center rounded-full font-display text-[12px] font-bold ${active ? 'is-on bg-navy text-cream' : 'text-navy'}`}
      style={{ top: `${c.y}%`, [c.side === 'left' ? 'left' : 'right']: -13 }}
      aria-hidden="true"
    >
      {c.n}
    </span>
  )
}

export function Features() {
  const head = useReveal<HTMLDivElement>()
  const stage = useReveal<HTMLDivElement>({ threshold: 0.2 })
  const [active, setActive] = useState<number | null>(null)

  const side = (s: 'left' | 'right') =>
    FEATURES.callouts.filter((c) => c.side === s).map((c) => (
      <div
        key={c.n}
        onMouseEnter={() => setActive(c.n)}
        onMouseLeave={() => setActive(null)}
        className={`feat-callout rv-i absolute inset-x-0 flex -translate-y-1/2 items-center ${s === 'left' ? 'flex-row' : 'flex-row-reverse'} ${active === c.n ? 'is-on' : ''}`}
        style={{ top: `${c.y}%` }}
      >
        <div className={`w-[min(220px,100%)] shrink-0 xl:w-[260px] ${s === 'left' ? 'text-right' : 'text-left'}`}>
          <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-navy">{c.title}</h3>
          <p className="mt-1 text-[15.5px] leading-snug text-ink-2">{c.text}</p>
        </div>
        <span className={`feat-line h-px min-w-[40px] flex-1 ${s === 'left' ? 'ml-6' : 'mr-6'} ${s === 'left' ? 'origin-right' : 'origin-left'}`} aria-hidden="true" />
      </div>
    ))

  return (
    <section id="features" className="relative overflow-hidden py-24 sm:py-32 lg:py-40" aria-labelledby="features-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div ref={head} className="rv mx-auto max-w-[900px] text-center">
          <p className="eyebrow rv-i text-ink-2">{FEATURES.kicker}</p>
          <h2 id="features-title" className="rv-i mt-5 text-[clamp(36px,4.6vw,72px)] font-extrabold text-navy">
            <Mixed text={FEATURES.title} light={FEATURES.titleLight} block />
          </h2>
          <p className="rv-i mx-auto mt-6 text-[18px] text-ink-2" style={{ maxWidth: '48ch' }}>{FEATURES.lede}</p>
        </div>

        <div ref={stage} className="rv feat-stage mt-14 sm:mt-20">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-[1fr_auto_1fr]">
            <div className="relative z-10 hidden lg:block">{side('left')}</div>

            <div className="relative mx-auto w-[min(250px,68vw)] sm:w-[270px] lg:w-[300px]">
              <span aria-hidden="true" className="absolute -inset-x-[28%] inset-y-[10%] lg:-inset-x-[16%] xl:-inset-x-[28%] -z-0 rounded-[48%_48%_40%_40%/38%_38%_30%_30%] bg-[#E6D7BE]" />
              <PhoneFrame className="relative">
                <LinoPractical />
              </PhoneFrame>
              {FEATURES.callouts.map((c) => (
                <Marker key={c.n} c={c} active={active === c.n} onHover={setActive} />
              ))}
            </div>

            <div className="relative z-10 hidden lg:block">{side('right')}</div>
          </div>

          {/* Below lg: the same callouts as a numbered list */}
          <ol className="mx-auto mt-14 grid max-w-[760px] grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:hidden">
            {FEATURES.callouts.map((c) => (
              <li key={c.n} className="rv-i flex gap-4">
                <span className="feat-marker is-static flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full font-display text-[12px] font-bold text-navy" aria-hidden="true">{c.n}</span>
                <div>
                  <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-navy">{c.title}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto mt-16 max-w-[900px] border-t border-navy/15 pt-7 text-center sm:mt-24">
          <p className="text-[15.5px] text-ink-2">
            <span className="font-semibold text-navy">{FEATURES.alsoLabel} </span>
            {FEATURES.also.join(' · ')}
          </p>
          <p className="mt-3 text-[14px] text-ink-2/80">{FEATURES.footnote}</p>
        </div>
      </div>
    </section>
  )
}
