import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { CTA_SECONDARY, HERO } from '../content'
import { useReducedMotion, useStaticHero } from '../hooks/useMedia'
import { Button } from './Button'
import { BrowserFrame, PhoneFrame } from './Frames'
import { Slogan } from './Logo'
import { asset, LinoDesktop, LinoMobile } from './mock/Mocks'
import { Circle, HalfCircle } from './Shapes'

const VIDEO_URL = asset('hero-scrub-v2.mp4')
const VIDEO_BYTES = 3559973 // real size, used when Content-Length is missing
const POSTER = 'hero-poster.jpg'

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const smooth = (t: number) => t * t * (3 - 2 * t)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const band = (p: number, a: number, b: number, first = false, last = false) => {
  const f = Math.min(0.03, (b - a) / 3)
  const fadeIn = first ? 1 : smooth(clamp((p - a) / f))
  const fadeOut = last ? 1 : 1 - smooth(clamp((p - (b - f)) / f))
  return fadeIn * fadeOut
}

/* ─────────────────────────── Shared hero copy ─────────────────────────── */

function HeroCopy({ center = false }: { center?: boolean }) {
  return (
    <>
      <p className="eyebrow hero-in flex items-start gap-3 text-ink-2" style={{ animationDelay: '.05s' }}>
        <span className="mt-[0.42em] inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-butter" aria-hidden="true" />
        {HERO.eyebrow}
      </p>
      <h1 className="mt-5 font-display text-[clamp(52px,7.4vw,124px)] font-extrabold leading-[0.92] tracking-[-0.05em] text-navy">
        <Slogan className="hero-words" />
      </h1>
      <p className="hero-in mt-6 font-display text-[clamp(20px,1.75vw,27px)] font-semibold leading-[1.2] tracking-[-0.02em] text-navy" style={{ animationDelay: '.42s', maxWidth: '22ch' }}>
        {HERO.sub}
      </p>
      <p className="hero-in mt-4 text-[17px] leading-relaxed text-ink-2 lg:text-[18px]" style={{ animationDelay: '.52s', maxWidth: '46ch', marginInline: center ? 'auto' : undefined }}>
        {HERO.body}
      </p>
      <div className={`hero-in mt-8 flex flex-wrap items-center gap-3 ${center ? 'justify-center' : ''}`} style={{ animationDelay: '.62s' }}>
        <Button />
        <Button href="#work" variant="ghost">
          {CTA_SECONDARY}
        </Button>
      </div>
      <p className={`hero-in mt-5 flex items-center gap-2 text-[14.5px] font-medium text-ink-2 ${center ? 'justify-center' : ''}`} style={{ animationDelay: '.72s' }}>
        <Check size={16} strokeWidth={2.6} className="text-navy" aria-hidden="true" />
        {HERO.reassurance}
      </p>
    </>
  )
}

/* ─────────────────────────── Scroll-scrubbed hero (laptops, desktops) ─────────────────────────── */

function ScrubHero() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const phone = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const b2 = useRef<HTMLDivElement>(null)
  const b3 = useRef<HTMLDivElement>(null)
  const shapes = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const ring = useRef<SVGSVGElement>(null)
  const [vstate, setVstate] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [box, setBox] = useState({ fx: 16, fy: 84, fw: 1200, fh: 700 })

  // Final rect of the browser window = the viewport under the nav, with a small margin.
  useLayoutEffect(() => {
    const measure = () => {
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      const nav = 76
      const m = vw > 1500 ? 24 : 16
      setBox({ fx: m, fy: nav + 6, fw: vw - m * 2, fh: vh - nav - 6 - m })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // Video: poster first, then the whole file as a Blob (works on hosts without Range support).
  useEffect(() => {
    const vEl = video.current
    if (!vEl) return
    const v: HTMLVideoElement = vEl
    let cancelled = false
    let started = false
    const ctrl = new AbortController()

    const ready = () => {
      if (cancelled) return
      setVstate('ready')
      window.dispatchEvent(new Event('scroll'))
    }
    const direct = () => {
      // Fallback (file:// or blocked fetch): let the browser stream it directly.
      if (cancelled) return
      v.preload = 'auto'
      v.src = VIDEO_URL
      v.load()
      v.addEventListener('loadeddata', ready, { once: true })
      v.addEventListener('error', () => !cancelled && setVstate('failed'), { once: true })
    }
    async function loadBlob() {
      let watchdog = window.setTimeout(() => ctrl.abort(), 20000)
      const res = await fetch(VIDEO_URL, { signal: ctrl.signal, priority: 'low' } as RequestInit)
      if (!res.ok || !res.body) throw new Error('video fetch failed')
      const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES
      const reader = res.body.getReader()
      const chunks: BlobPart[] = []
      let got = 0
      let lastRing = 0
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        window.clearTimeout(watchdog)
        watchdog = window.setTimeout(() => ctrl.abort(), 20000)
        chunks.push(value)
        got += value.length
        const frac = Math.min(1, got / total)
        const now = performance.now()
        if (ring.current && (now - lastRing > 100 || frac === 1)) {
          lastRing = now
          ring.current.style.setProperty('--ld', String(Math.round(126 * (1 - frac))))
        }
      }
      window.clearTimeout(watchdog)
      if (cancelled) return
      v.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }))
      v.load()
      v.addEventListener('loadeddata', ready, { once: true })
    }
    const start = () => {
      if (started || cancelled) return
      started = true
      loadBlob().catch(() => direct())
    }
    const img = new Image()
    img.onload = start
    img.onerror = start
    img.src = asset(POSTER)
    const safety = window.setTimeout(start, 4000)
    return () => {
      cancelled = true
      ctrl.abort()
      window.clearTimeout(safety)
      if (v.src.startsWith('blob:')) URL.revokeObjectURL(v.src)
    }
  }, [])

  // The drive: scroll sets a target, a rAF loop eases toward it and rests when converged.
  useEffect(() => {
    const v = video.current!
    let target = 0
    let shown = -1
    let raf: number | null = null
    let last = 0
    let onScreen = true
    let seekBusy = false
    let pending: number | null = null
    const cache: Record<string, string> = {}
    const write = (el: HTMLElement | null, prop: string, val: string) => {
      if (!el) return
      const key = (el.dataset.k ||= Math.random().toString(36).slice(2)) + prop
      if (cache[key] === val) return
      cache[key] = val
      el.style.setProperty(prop, val)
    }

    const requestSeek = (t: number) => {
      if (!v.duration || Number.isNaN(v.duration)) return
      if (seekBusy) {
        pending = t
        return
      }
      if (Math.abs(v.currentTime - t) < 0.01) return
      seekBusy = true
      v.currentTime = t
    }
    const onSeeked = () => {
      seekBusy = false
      if (pending !== null) {
        const t = pending
        pending = null
        requestSeek(t)
      }
    }
    const onErr = () => {
      seekBusy = false
      pending = null
    }
    v.addEventListener('seeked', onSeeked)
    v.addEventListener('error', onErr)

    const progress = () => {
      const s = section.current!
      const r = s.getBoundingClientRect()
      const range = s.offsetHeight - window.innerHeight
      return clamp(-r.top / range)
    }

    const render = (p: number) => {
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      const { fx, fy, fw, fh } = box
      // Starting rect: right half, vertically centred under the nav.
      const w0 = Math.min(vw * 0.5, (vh - 170) * (fw / fh))
      const s0 = w0 / fw
      const h0 = fh * s0
      const x0 = vw - w0 - Math.max(24, vw * 0.035)
      const y0 = 76 + (vh - 76 - h0) / 2 + 8
      const e = easeInOut(clamp((p - 0.05) / 0.55))
      const s = s0 + (1 - s0) * e
      const tx = (x0 - fx) * (1 - e)
      const ty = (y0 - fy) * (1 - e)
      const ry = -7 * (1 - e)
      write(frame.current, 'transform', `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) perspective(2400px) rotateY(${ry.toFixed(3)}deg) scale(${s.toFixed(4)})`)

      // Phone: sits on the frame's lower-left corner, slips away as the window takes over.
      const pe = smooth(clamp(p / 0.3))
      const pw = w0 * 0.2
      const px = x0 + w0 - pw * 0.72
      const py = y0 + h0 - pw * (19.5 / 9) * 0.7
      write(phone.current, 'width', `${pw.toFixed(1)}px`)
      write(phone.current, 'transform', `translate3d(${px.toFixed(1)}px, ${(py + pe * 160).toFixed(1)}px, 0) rotate(${(4 + pe * 4).toFixed(2)}deg)`)
      write(phone.current, 'opacity', (1 - pe).toFixed(3))

      // Band 1: the Kerasma hero copy steps aside to make room.
      const k1 = smooth(clamp((p - 0.06) / 0.16))
      write(copy.current, 'opacity', (1 - k1).toFixed(3))
      write(copy.current, 'transform', `translate3d(${(-60 * k1).toFixed(1)}px, 0, 0)`)
      write(copy.current, 'visibility', k1 >= 0.999 ? 'hidden' : 'visible')
      write(shapes.current, 'opacity', (1 - smooth(clamp((p - 0.04) / 0.3))).toFixed(3))

      // Band 2 and 3, paced in scroll distance with long plateaus.
      const o2 = band(p, 0.3, 0.64)
      const k2 = clamp((p - 0.3) / 0.06)
      write(b2.current, 'opacity', o2.toFixed(3))
      write(b2.current, '--k', k2.toFixed(3))
      write(b2.current, 'visibility', o2 < 0.001 ? 'hidden' : 'visible')
      const o3 = band(p, 0.7, 1, false, true)
      const k3 = clamp((p - 0.7) / 0.08)
      write(b3.current, 'opacity', o3.toFixed(3))
      write(b3.current, '--k', k3.toFixed(3))
      write(b3.current, 'visibility', o3 < 0.001 ? 'hidden' : 'visible')

      // Video time: the pour plays through almost the whole journey and rests at the end.
      if (v.duration) requestSeek(clamp((p - 0.02) / 0.9) * (v.duration - 0.05))
    }

    const tick = (now: number) => {
      const dt = Math.min(100, now - (last || now))
      last = now
      const k = 0.14
      shown = shown < 0 ? target : shown + (target - shown) * (1 - Math.pow(1 - k, dt / 16.667))
      if (Math.abs(target - shown) < 0.0004) {
        shown = target
        raf = null
        last = 0
      } else raf = requestAnimationFrame(tick)
      render(shown)
    }
    const onScroll = () => {
      target = progress()
      if (raf === null && onScreen) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      if (onScreen) onScroll()
    })
    io.observe(section.current!)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    shown = -1
    onScroll()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      v.removeEventListener('seeked', onSeeked)
      v.removeEventListener('error', onErr)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [box])

  return (
    <section id="top" ref={section} className="relative" style={{ height: '400vh' }} aria-labelledby="hero-title">
      <div ref={stage} className={`sticky top-0 h-screen overflow-hidden ${vstate === 'ready' ? 'video-ready' : ''}`}>
        {/* Official shapes, whisper level */}
        <div ref={shapes} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <HalfCircle className="absolute -bottom-px left-[6vw] w-[min(30vw,420px)]" color="var(--color-powder)" style={{ opacity: 0.55 }} />
          <Circle className="live-float absolute right-[3vw] top-[13vh] w-[min(7vw,96px)]" />
        </div>

        {/* Band 1: the Kerasma promise */}
        <div ref={copy} className="absolute left-[max(24px,4.2vw)] top-0 flex h-full w-[min(39vw,600px)] flex-col justify-center pt-[76px]" style={{ willChange: 'transform, opacity' }}>
          <div id="hero-title" className="sr-only">Kerasma Studio: web design for hospitality</div>
          <HeroCopy />
        </div>

        {/* The growing browser window: rendered at its final size, scaled down at the start, so it is crisp at both ends */}
        <div
          ref={frame}
          className="absolute"
          style={{ left: box.fx, top: box.fy, width: box.fw, height: box.fh, transformOrigin: '0 0', willChange: 'transform' }}
          aria-label="Homepage concept for Lino Coffee House, a fictional café"
          role="img"
        >
          <BrowserFrame url="concepts.kerasma.studio/lino" className="h-full w-full">
            <div className="absolute inset-0" aria-hidden="true">
              <LinoDesktop
                hideChip
                eager
                heroImg={POSTER}
                media={
                  <video
                    ref={video}
                    className="hero-video absolute inset-0 h-full w-full object-cover"
                    muted
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                }
              />
            </div>
            {vstate === 'loading' && (
              <svg ref={ring} className="ring absolute bottom-5 right-5 h-9 w-9" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(246,243,235,.35)" strokeWidth="3" />
                <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="126" style={{ strokeDashoffset: 'var(--ld,126)', transform: 'rotate(-90deg)', transformOrigin: 'center' }} />
              </svg>
            )}
          </BrowserFrame>
        </div>

        {/* Mobile view of the same concept */}
        <div ref={phone} className="absolute left-0 top-0" style={{ transformOrigin: '50% 100%', willChange: 'transform, opacity' }} aria-hidden="true">
          <PhoneFrame>
            <LinoMobile eager />
          </PhoneFrame>
        </div>

        {/* Band 2: what you are looking at */}
        <div ref={b2} className="pointer-events-none absolute inset-x-0 bottom-[7vh] flex justify-center px-6" style={{ opacity: 0, visibility: 'hidden' }}>
          <div className="band-chip max-w-[560px] rounded-2xl px-6 py-4 text-center text-cream" style={{ transform: 'translateY(calc((1 - var(--k,0)) * -18px))' }}>
            <p className="eyebrow text-butter">{HERO.band2.kicker}</p>
            <p className="mt-1.5 font-display text-[clamp(18px,1.5vw,22px)] font-bold tracking-[-0.02em]">{HERO.band2.line}</p>
          </div>
        </div>

        {/* Band 3: the settle, with the CTA */}
        <div ref={b3} className="on-dark absolute bottom-[max(28px,5vh)] right-[max(28px,3vw)] w-[min(500px,calc(100vw-56px))]" style={{ opacity: 0, visibility: 'hidden' }}>
          <div className="rounded-[22px] bg-navy p-6 text-cream shadow-[0_30px_60px_-20px_rgba(10,18,30,.6)]" style={{ transform: 'translateY(calc((1 - var(--k,0)) * 26px))' }}>
            <p className="font-display text-[clamp(22px,1.9vw,28px)] font-extrabold leading-tight tracking-[-0.03em]">
              {HERO.band3.title}
            </p>
            <p className="mt-2 text-[15.5px] text-powder-2">{HERO.band3.line}</p>
            <div className="mt-5" style={{ opacity: 'clamp(0, calc((var(--k,0) - .4) * 2.5), 1)' as unknown as number }}>
              <Button />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Static hero (phones, portrait tablets, reduced motion) ─────────────────────────── */

function StaticHero() {
  const comp = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  // A light, transform-only take on the signature: the mockup grows a little as you scroll.
  useEffect(() => {
    const el = comp.current
    if (!el || reduced) {
      el?.style.setProperty('--m', '1')
      return
    }
    let raf = 0
    let lastVal = ''
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const m = clamp((vh - r.top) / (vh * 0.9))
      const val = m.toFixed(3)
      if (val !== lastVal) {
        lastVal = val
        el.style.setProperty('--m', val)
      }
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
    <section id="top" className="relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+36px)] sm:pb-24" aria-labelledby="hero-title-s">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Circle className="live-float absolute -right-6 top-[88px] w-20 sm:w-28" />
        <HalfCircle className="absolute -bottom-px -left-10 w-[70vw] max-w-[420px]" color="var(--color-powder)" style={{ opacity: 0.5 }} />
      </div>
      <div className="relative mx-auto max-w-[760px] px-6 text-left sm:px-10">
        <div id="hero-title-s" className="sr-only">Kerasma Studio: web design for hospitality</div>
        <HeroCopy />
      </div>

      <div ref={comp} className="relative mx-auto mt-12 max-w-[900px] px-5 sm:mt-16 sm:px-10" style={{ ['--m' as string]: 0.4 }}>
        <div style={{ transform: 'scale(calc(.9 + .1 * var(--m)))', transformOrigin: '50% 0%' }}>
          <BrowserFrame url="concepts.kerasma.studio/lino" className="aspect-[16/11] w-full sm:aspect-[16/10]">
            <div className="absolute inset-0" aria-hidden="true">
              <LinoDesktop hideChip />
            </div>
          </BrowserFrame>
        </div>
        <div
          className="absolute -bottom-10 right-2 w-[34%] max-w-[210px] sm:-bottom-14 sm:right-4"
          style={{ transform: 'translateY(calc((1 - var(--m)) * 40px)) rotate(calc(2deg + (1 - var(--m)) * 4deg))' }}
          aria-hidden="true"
        >
          <PhoneFrame>
            <LinoMobile />
          </PhoneFrame>
        </div>
        <p className="sr-only">Homepage concept for Lino Coffee House, a fictional café, shown on a laptop and a phone.</p>
      </div>
      <p className="relative mx-auto mt-16 max-w-[900px] px-6 text-[13px] font-semibold text-navy sm:mt-20 sm:px-10">
        Concept for a fictional café · designed by Kerasma Studio
      </p>
    </section>
  )
}

export function Hero() {
  const isStatic = useStaticHero()
  return isStatic ? <StaticHero /> : <ScrubHero />
}
