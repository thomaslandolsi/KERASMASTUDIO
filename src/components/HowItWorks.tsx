import { useEffect, useRef } from 'react'
import { CheckCircle2, MessageCircle, Sparkles } from 'lucide-react'
import { HOW } from '../content'
import { useReveal } from '../hooks/useReveal'
import { useReducedMotion } from '../hooks/useMedia'
import { Button } from './Button'
import { BrowserFrame, PhoneFrame } from './Frames'
import { asset, LinoDesktop, NyxtaMobile } from './mock/Mocks'

/* Three illustrations, one per step, so every step gets equal weight. */

function StepTell() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] rounded-[22px] bg-cream p-5 shadow-[var(--shadow-soft)]" aria-hidden="true">
      <div className="flex items-center gap-3">
        <div className="relative h-11 w-11 overflow-hidden rounded-full">
          <img src={asset('storefront-960.jpg')} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="text-[13px] leading-tight">
          <b className="block text-navy">Your place</b>
          <span className="text-ink-2">Brunch spot · Old Town</span>
        </div>
      </div>
      <div className="mt-4 rounded-2xl rounded-tl-sm bg-cream-2 px-4 py-3 text-[14px] text-navy">
        We&apos;re a small brunch café with big windows and a lot of regulars.
      </div>
      <div className="mt-2 rounded-2xl rounded-tl-sm bg-cream-2 px-4 py-3 text-[14px] text-navy">
        Here&apos;s our Instagram and our menu.
      </div>
      <div className="ml-auto mt-3 w-fit rounded-2xl rounded-tr-sm bg-navy px-4 py-3 text-[14px] text-cream">
        Lovely. We&apos;ll start sketching.
      </div>
    </div>
  )
}

function StepMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]" aria-hidden="true">
      <BrowserFrame url="your-place.com" className="aspect-[16/10] w-full">
        <LinoDesktop name="your place" hideChip />
      </BrowserFrame>
      <span className="absolute -right-2 -top-3 inline-flex items-center gap-1.5 rounded-full bg-butter px-3 py-1.5 text-[13px] font-bold text-navy shadow-[var(--shadow-soft)]">
        <Sparkles size={14} /> Your free mockup
      </span>
    </div>
  )
}

function StepLive() {
  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-end justify-center gap-5" aria-hidden="true">
      <div className="w-[38%] max-w-[150px]">
        <PhoneFrame>
          <NyxtaMobile />
        </PhoneFrame>
      </div>
      <ul className="mb-4 space-y-2.5 rounded-[18px] bg-cream p-4 text-[14px] font-medium text-navy shadow-[var(--shadow-soft)]">
        {['Menu page', 'Reservations', 'Maps & hours', 'Live on your domain'].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <CheckCircle2 size={17} className="text-navy" strokeWidth={2.2} /> {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

const ILLU = [StepTell, StepMockup, StepLive]

export function HowItWorks() {
  const head = useReveal<HTMLDivElement>()
  const list = useRef<HTMLOListElement>(null)
  const line = useRef<SVGPathElement>(null)
  const reduced = useReducedMotion()

  // The line draws itself as the visitor moves through the steps.
  useEffect(() => {
    const ol = list.current
    const path = line.current
    if (!ol || !path) return
    if (reduced) {
      path.style.strokeDashoffset = '0'
      return
    }
    let raf = 0
    let last = ''
    const update = () => {
      raf = 0
      const r = ol.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height))
      const v = (1 - p).toFixed(3)
      if (v !== last) {
        last = v
        path.style.strokeDashoffset = v
      }
      ol.querySelectorAll<HTMLElement>('[data-step]').forEach((li) => {
        const lr = li.getBoundingClientRect()
        li.classList.toggle('lit', lr.top < vh * 0.62)
      })
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section id="how" className="relative bg-cream-2 py-24 sm:py-32 lg:py-40" aria-labelledby="how-title">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-[max(24px,4.2vw)]">
        <div ref={head} className="rv lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
            <p className="eyebrow rv-i text-ink-2">How it works</p>
            <h2 id="how-title" className="rv-i mt-5 text-[clamp(38px,4.4vw,68px)] font-extrabold text-navy">
              {HOW.title}
            </h2>
            <p className="rv-i mt-6 text-[18px] text-ink-2" style={{ maxWidth: '34ch' }}>{HOW.lede}</p>
            <div className="rv-i mt-8 hidden lg:block">
              <Button />
            </div>
          </div>
        </div>

        <ol ref={list} className="relative lg:col-span-8 lg:col-start-5">
          <svg className="pointer-events-none absolute left-[21px] top-2 h-[calc(100%-16px)] w-[2px] overflow-visible" preserveAspectRatio="none" viewBox="0 0 2 100" aria-hidden="true">
            <path d="M1 0 V100" stroke="rgb(23 43 69 / .14)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path ref={line} d="M1 0 V100" stroke="var(--color-navy)" strokeWidth="2" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: 1 }} />
          </svg>
          {HOW.steps.map((s, i) => {
            const Illu = ILLU[i]
            const Icon = [MessageCircle, Sparkles, CheckCircle2][i]
            return (
              <li key={s.n} data-step className="step relative grid grid-cols-1 gap-8 pb-20 pl-16 last:pb-0 md:grid-cols-2 md:items-center md:gap-10 md:pl-20">
                <span className="step-dot absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy/20 bg-cream font-display text-[14px] font-bold text-navy transition-[background-color,border-color,transform] duration-500">
                  {s.n}
                </span>
                <div>
                  <Icon size={22} className="text-navy" aria-hidden="true" />
                  <h3 className="mt-4 text-[clamp(24px,2.2vw,34px)] font-extrabold text-navy">{s.title}</h3>
                  <p className="mt-3 text-[17px] text-ink-2" style={{ maxWidth: '34ch' }}>{s.text}</p>
                </div>
                <Illu />
              </li>
            )
          })}
        </ol>
        <div className="lg:hidden">
          <Button />
        </div>
      </div>
    </section>
  )
}
