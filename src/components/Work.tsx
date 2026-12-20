import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { WORK, type ConceptId } from '../content'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'
import { BrowserFrame, PhoneFrame } from './Frames'
import { MOCKS } from './mock/Mocks'
import { ConceptSite } from './mock/ConceptSites'
import { Mixed } from './Mixed'

type Concept = (typeof WORK.concepts)[number]

function ConceptRow({ c, flip, onOpen }: { c: Concept; flip: boolean; onOpen: (id: ConceptId) => void }) {
  const ref = useReveal<HTMLElement>({ threshold: 0.15 })
  const { Desktop, Mobile, url } = MOCKS[c.id]
  const dark = c.id === 'nyxta'
  return (
    <article ref={ref} className="rv group grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-16" aria-labelledby={`c-${c.id}`}>
      <div className={`relative lg:col-span-8 ${flip ? 'lg:order-2 lg:col-start-5' : ''}`}>
        {/* The concept's own colour behind its mockup: one glance tells the three directions apart. */}
        <div
          aria-hidden="true"
          className={`rv-i absolute -inset-x-2 -bottom-10 -top-6 sm:-inset-x-6 sm:-top-10 sm:-bottom-14 ${flip ? 'rounded-tr-[120px] sm:rounded-tr-[220px]' : 'rounded-tl-[120px] sm:rounded-tl-[220px]'}`}
          style={{ background: c.backdrop }}
        />
        <button
          type="button"
          onClick={() => onOpen(c.id)}
          className="focus-navy rv-i relative block w-full rounded-[16px] text-left shadow-[0_24px_50px_-30px_rgb(23_43_69/0.55)] transition-[transform,box-shadow] duration-700 group-hover:-translate-y-1.5 group-hover:shadow-[0_34px_60px_-30px_rgb(23_43_69/0.65)]"
          style={{ transitionTimingFunction: 'var(--ease-out-soft)' }}
          aria-label={WORK.viewAria(c.name)}
        >
          <BrowserFrame url={url} dark={dark} className="aspect-[16/10] w-full">
            <div className="absolute inset-0 transition-transform duration-[1.4s] group-hover:scale-[1.025]" style={{ transitionTimingFunction: 'var(--ease-out-soft)' }} aria-hidden="true">
              <Desktop />
            </div>
          </BrowserFrame>
        </button>
        <div
          className="rv-i pointer-events-none absolute -bottom-8 -right-1 w-[27%] max-w-[190px] transition-transform duration-700 group-hover:-translate-y-3 sm:right-6 sm:w-[21%]"
          style={{ transitionTimingFunction: 'var(--ease-out-soft)' }}
          aria-hidden="true"
        >
          <PhoneFrame>
            <Mobile />
          </PhoneFrame>
        </div>
      </div>

      <div className={`lg:col-span-4 ${flip ? 'lg:order-1 lg:col-start-1' : ''}`}>
        <div className="rv-i flex items-center gap-3">
          <span className="font-display text-[15px] font-bold text-navy">{c.n}</span>
          <span className="h-px w-8 bg-navy/30" aria-hidden="true" />
          <span className="rounded-full bg-powder/45 px-3 py-1 text-[12.5px] font-bold uppercase tracking-[0.14em] text-navy">{WORK.chip}</span>
        </div>
        <p className="eyebrow rv-i mt-6 text-ink-2">{c.category}</p>
        <h3 id={`c-${c.id}`} className="rv-i mt-3 text-[clamp(30px,3vw,46px)] font-extrabold text-navy">
          {c.label}
        </h3>
        <p className="rv-i mt-1 text-[15px] font-medium text-ink-2">{c.name} · {WORK.fictional}</p>
        <div className="rv-i mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-navy">
          <span className="font-semibold">{c.mood}</span>
          <span className="flex items-center gap-1.5" aria-label={`Palette: ${c.palette.join(', ')}`}>
            {c.palette.map((hex) => (
              <span key={hex} className="inline-block h-[18px] w-[18px] rounded-full border border-navy/20" style={{ background: hex }} />
            ))}
          </span>
          <span className="text-ink-2">{WORK.typeLabel} · {c.typeface}</span>
        </div>
        <p className="rv-i mt-5 text-[17px] text-ink-2" style={{ maxWidth: '40ch' }}>{c.description}</p>
        <ul className="rv-i mt-6 flex flex-wrap gap-2" aria-label={WORK.directionAria}>
          {c.direction.map((d) => (
            <li key={d} className="rounded-full border border-navy/20 px-3 py-1 text-[14.5px] text-navy">{d}</li>
          ))}
        </ul>
        <button type="button" onClick={() => onOpen(c.id)} className="btn btn-ghost btn-sm rv-i mt-8 text-navy">
          {WORK.viewButton} <ArrowUpRight size={17} className="arrow" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}

function ConceptDialog({ id, onClose }: { id: ConceptId | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const c = WORK.concepts.find((x) => x.id === id)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (id && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!id && d.open) d.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [id])
  const m = c ? MOCKS[c.id] : null
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="concept-dialog m-auto w-[min(1240px,calc(100vw-24px))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-navy/70 backdrop:backdrop-blur-sm"
      aria-labelledby="dlg-title"
    >
      {c && m && (
        <div className="max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[24px] bg-cream p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-ink-2">{WORK.chip} {c.n} · {c.category}</p>
              <h3 id="dlg-title" className="mt-2 text-[clamp(26px,3vw,40px)] font-extrabold text-navy">{c.name}</h3>
            </div>
            <button type="button" onClick={onClose} className="focus-navy inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-cream" aria-label={WORK.close}>
              <X size={20} />
            </button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[14.5px] text-ink-2">
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-butter" aria-hidden="true" />
            {WORK.exploreHint}
          </p>
          {/* Both versions can be explored. Below md the desktop one would be too small to read: phone only. Stacked until lg. */}
          <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1fr_240px]">
            <BrowserFrame url={m.url} dark={c.id === 'nyxta'} className="hidden aspect-[16/10] w-full md:flex">
              <ConceptSite id={c.id} label={WORK.siteAria(c.name, WORK.desktop)} />
            </BrowserFrame>
            <div className="mx-auto w-[min(300px,78vw,calc((100dvh-230px)*0.46))] md:w-[260px] lg:w-full">
              <PhoneFrame>
                <ConceptSite id={c.id} mobile label={WORK.siteAria(c.name, WORK.mobile)} />
              </PhoneFrame>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-navy/15 pt-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-[17px] text-ink-2" style={{ maxWidth: '62ch' }}>{c.description}</p>
              <p className="mt-2 text-[14px] text-ink-2">{WORK.dialogNote}</p>
            </div>
            <Button onClick={onClose}>
              {WORK.dialogCta} <span className="arrow" aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function Work() {
  const head = useReveal<HTMLDivElement>()
  const [open, setOpen] = useState<ConceptId | null>(null)
  return (
    <section id="work" className="relative py-24 sm:py-32 lg:py-40" aria-labelledby="work-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <div ref={head} className="rv max-w-[980px]">
          <p className="eyebrow rv-i text-ink-2">{WORK.kicker}</p>
          <h2 id="work-title" className="rv-i mt-5 text-[clamp(40px,5.4vw,84px)] font-extrabold text-navy">
            <Mixed text={WORK.title} light={WORK.titleLight} block />
          </h2>
          <p className="rv-i mt-6 text-[18px] text-ink-2" style={{ maxWidth: '48ch' }}>{WORK.lede}</p>
          <p className="rv-i mt-6 flex items-start gap-3 text-[15.5px] text-ink-2" style={{ maxWidth: '62ch' }}>
            <span className="mt-[7px] inline-block h-2 w-2 shrink-0 rounded-full bg-butter" aria-hidden="true" />
            {WORK.note}
          </p>
        </div>
        <div className="mt-24 space-y-32 sm:mt-28 sm:space-y-44">
          {WORK.concepts.map((c, i) => (
            <ConceptRow key={c.id} c={c} flip={i % 2 === 1} onOpen={setOpen} />
          ))}
        </div>
        <div className="mt-28 flex flex-col items-start gap-5 border-t border-navy/15 pt-10 sm:mt-36 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[clamp(22px,2vw,30px)] font-bold tracking-[-0.02em] text-navy">{WORK.closing}</p>
          <Button />
        </div>
      </div>
      <ConceptDialog id={open} onClose={() => setOpen(null)} />
    </section>
  )
}
