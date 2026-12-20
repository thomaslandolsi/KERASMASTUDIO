import type { ConceptId } from '../../content'
import { ROOT } from '../../i18n'

/**
 * The three fictional concept websites. Each one has its own identity on purpose
 * (fonts, palette, layout): they are client sites, not Kerasma pages.
 * Every size is in container units (cqw), so the same markup renders crisp at
 * any width: inside the hero's growing browser window, a portfolio card, or a phone.
 */

/** Public assets live at the site root; the Greek page is one folder down. */
export const asset = (p: string) => `${ROOT}assets/${p}`

type MockProps = {
  name?: string
  /** Optional element (the scrubbed video) layered over the hero image. */
  media?: React.ReactNode
  eager?: boolean
  /** Inside the concept dialog: makes the site's own links jump to its sections. */
  onNav?: (to: string) => void
  /** Inside the concept dialog: opens the phone's menu. */
  onMenu?: () => void
}

/** A link of the fictional site: a real button when the site can be explored, plain text in previews. */
export function L({ to, onNav, style, children, label }: { to: string; onNav?: (to: string) => void; style?: React.CSSProperties; children: React.ReactNode; label?: string }) {
  if (!onNav) return <span style={style}>{children}</span>
  return (
    <button type="button" className="cs-link" aria-label={label} onClick={() => onNav(to)} style={style}>
      {children}
    </button>
  )
}

export const Img = ({ src, alt, eager, className = '', style, sizes = '(max-width: 900px) 100vw, 60vw' }: { src: string; alt: string; eager?: boolean; className?: string; style?: React.CSSProperties; sizes?: string }) => (
  <img
    src={asset(src)}
    srcSet={`${asset(src.replace('.jpg', '-960.jpg'))} 960w, ${asset(src)} 1920w`}
    sizes={sizes}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    className={`absolute inset-0 h-full w-full object-cover ${className}`}
    style={style}
  />
)

/** Two-line menu icon of the phone versions: a button when the site can be explored. */
export function Burger({ color, onMenu }: { color: string; onMenu?: () => void }) {
  const lines = (
    <span className="flex flex-col" style={{ gap: '1.4cqw' }}>
      <span style={{ width: '6cqw', height: 2, background: color }} />
      <span style={{ width: '6cqw', height: 2, background: color }} />
    </span>
  )
  if (!onMenu) return lines
  return (
    <button type="button" className="cs-link" onClick={onMenu} aria-label="Open the site menu" style={{ padding: '2cqw', margin: '-2cqw' }}>
      {lines}
    </button>
  )
}

/* ───────────────────────────── Lino Coffee House ───────────────────────────── */

export function LinoDesktop({ name = 'lino', media, eager, hideChip, heroImg = 'lino-hero.jpg', onNav }: MockProps & { hideChip?: boolean; heroImg?: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: '#F3EDE2', color: '#2E2119', fontFamily: '"DM Sans Variable", sans-serif' }}>
      <div className="absolute inset-y-0 left-0" style={{ width: '118%' }}>
        <Img src={heroImg} alt="Espresso cup on an oak counter in a sunlit café" eager={eager} sizes="100vw" />
        {media}
      </div>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(30,20,14,.62) 0%, rgba(30,20,14,.34) 38%, rgba(30,20,14,0) 62%), linear-gradient(180deg, rgba(30,20,14,.45) 0%, rgba(30,20,14,0) 22%)' }} />
      {/* nav */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: '2.2cqw 3.4cqw', color: '#F7F1E6' }}>
        <div className="flex items-baseline" style={{ gap: '.6cqw' }}>
          <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: '2.7cqw', lineHeight: 1 }}>{name.toLowerCase()}</span>
          <span style={{ fontSize: '.78cqw', letterSpacing: '.28em', textTransform: 'uppercase', opacity: 0.85 }}>coffee house</span>
        </div>
        <div className="flex items-center" style={{ gap: '2.6cqw', fontSize: '1.05cqw' }}>
          <L to="menu" onNav={onNav}>Menu</L><L to="visit" onNav={onNav}>Visit</L><L to="story" onNav={onNav}>Story</L><L to="gift" onNav={onNav}>Gift cards</L>
          <L to="menu" onNav={onNav} style={{ background: '#F7F1E6', color: '#2E2119', borderRadius: 99, padding: '.75cqw 1.5cqw', fontWeight: 600 }}>Order ahead</L>
        </div>
      </div>
      {/* hero copy */}
      <div className="absolute" style={{ left: '3.4cqw', top: '24%', width: '40cqw', color: '#F7F1E6' }}>
        <div style={{ fontSize: '.85cqw', letterSpacing: '.3em', textTransform: 'uppercase', opacity: 0.9, marginBottom: '1.4cqw' }}>Specialty coffee · Old Town</div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: '5.6cqw', lineHeight: 0.98, letterSpacing: '-.01em' }}>
          Slow coffee,<br /><em>poured with care.</em>
        </div>
        <p style={{ fontSize: '1.2cqw', lineHeight: 1.5, marginTop: '1.6cqw', maxWidth: '30cqw', opacity: 0.92 }}>
          Single origin beans, fresh pastries and a quiet table by the window. Open every day from 7:30.
        </p>
        <div className="flex" style={{ gap: '1cqw', marginTop: '2.2cqw', fontSize: '1.05cqw', fontWeight: 600 }}>
          <L to="menu" onNav={onNav} style={{ background: '#C98B4E', color: '#FFF8EE', borderRadius: 99, padding: '.95cqw 1.9cqw' }}>See the menu</L>
          <L to="visit" onNav={onNav} style={{ border: '1px solid rgba(247,241,230,.7)', borderRadius: 99, padding: '.95cqw 1.9cqw' }}>Find us</L>
        </div>
      </div>
      {/* hours chip */}
      {!hideChip && <div className="absolute flex items-center" style={{ left: '3.4cqw', bottom: '3cqw', gap: '1.4cqw', background: 'rgba(243,237,226,.94)', borderRadius: '1.2cqw', padding: '1.1cqw 1.6cqw', fontSize: '.95cqw' }}>
        <span className="rounded-full" style={{ width: '.7cqw', height: '.7cqw', background: '#7A9A62' }} />
        <span><b>Open now</b> · until 16:00</span>
        <span style={{ opacity: 0.5 }}>|</span>
        <span>Old Town</span>
      </div>}
    </div>
  )
}

export function LinoMobile({ name = 'lino', eager, onNav, onMenu }: MockProps) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: '#F3EDE2', color: '#2E2119', fontFamily: '"DM Sans Variable", sans-serif' }}>
      <div className="relative" style={{ height: '62%' }}>
        <Img src="lino-hero.jpg" alt="" eager={eager} sizes="(max-width: 640px) 45vw, 260px" style={{ objectPosition: '32% 50%' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(30,20,14,.5), rgba(30,20,14,0) 30%, rgba(30,20,14,0) 55%, rgba(30,20,14,.65))' }} />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: '6cqw', color: '#F7F1E6' }}>
          <span style={{ fontFamily: '"Instrument Serif", serif', fontSize: '9cqw', lineHeight: 1 }}>{name.toLowerCase()}</span>
          <Burger color="#F7F1E6" onMenu={onMenu} />
        </div>
        <div className="absolute inset-x-0 bottom-0" style={{ padding: '6cqw', color: '#F7F1E6' }}>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: '11.5cqw', lineHeight: 0.98 }}>Slow coffee, <em>poured with care.</em></div>
        </div>
      </div>
      <div style={{ padding: '6cqw' }}>
        <div className="flex" style={{ gap: '2.5cqw', fontSize: '3.6cqw', fontWeight: 600 }}>
          <L to="menu" onNav={onNav} style={{ background: '#C98B4E', color: '#FFF8EE', borderRadius: 99, padding: '3cqw 5cqw' }}>See the menu</L>
          <L to="visit" onNav={onNav} style={{ border: '1px solid rgba(46,33,25,.35)', borderRadius: 99, padding: '3cqw 5cqw' }}>Find us</L>
        </div>
        <div className="flex items-center" style={{ gap: '2.4cqw', marginTop: '6cqw', fontSize: '3.4cqw' }}>
          <span className="rounded-full" style={{ width: '2cqw', height: '2cqw', background: '#7A9A62' }} />
          <span><b>Open now</b> · until 16:00</span>
        </div>
        <div style={{ marginTop: '2cqw', fontSize: '3.4cqw', opacity: 0.7 }}>Old Town · two minutes from the square</div>
      </div>
    </div>
  )
}

/* ───────────────────────────── Alati Kitchen ───────────────────────────── */

export function AlatiDesktop({ name = 'Alati', eager, onNav }: MockProps) {
  return (
    <div className="relative grid h-full w-full overflow-hidden" style={{ gridTemplateColumns: '44% 56%', background: '#EEE8DD', color: '#29261F', fontFamily: '"DM Sans Variable", sans-serif' }}>
      <div className="relative flex flex-col" style={{ padding: '2.4cqw 3.2cqw' }}>
        <div className="flex items-center justify-between" style={{ fontSize: '.95cqw' }}>
          <span style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '2.3cqw', fontWeight: 500 }}>{name}</span>
          <span className="flex" style={{ gap: '1.8cqw', letterSpacing: '.12em', textTransform: 'uppercase', fontSize: '.78cqw' }}>
            <L to="menu" onNav={onNav}>Menu</L><L to="wine" onNav={onNav}>Wine</L><L to="private" onNav={onNav}>Private dining</L>
          </span>
        </div>
        <div className="mt-auto" style={{ marginBottom: '4cqw' }}>
          <div style={{ fontSize: '.8cqw', letterSpacing: '.3em', textTransform: 'uppercase', color: '#5C6240', marginBottom: '1.6cqw' }}>No. 08 · Winter menu</div>
          <div style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, fontSize: '5cqw', lineHeight: 0.95, letterSpacing: '-.015em' }}>
            Seasonal plates <em>from the coast,</em> served slowly.
          </div>
          <div style={{ width: '6cqw', height: 1, background: '#29261F', margin: '2.2cqw 0' }} />
          <p style={{ fontSize: '1.08cqw', lineHeight: 1.6, maxWidth: '28cqw', opacity: 0.85 }}>
            Fish from the morning boats, vegetables from the hills, a short list of natural wines.
          </p>
          <div className="flex items-center" style={{ gap: '1.6cqw', marginTop: '2.4cqw', fontSize: '1cqw', fontWeight: 600 }}>
            <L to="reserve" onNav={onNav} style={{ background: '#29261F', color: '#EEE8DD', padding: '1cqw 2cqw' }}>Reserve a table</L>
            <L to="menu" onNav={onNav} style={{ borderBottom: '1px solid currentColor', paddingBottom: '.2cqw' }}>View the menu</L>
          </div>
        </div>
        <div className="flex justify-between" style={{ fontSize: '.82cqw', opacity: 0.7 }}>
          <span>Tue to Sun · 19:00 to 23:30</span><span>Limassol Marina</span>
        </div>
      </div>
      <div className="relative">
        <Img src="alati-plate.jpg" alt="Sea bream crudo with citrus on a stone plate" eager={eager} />
        <div className="absolute" style={{ right: '2.4cqw', bottom: '2.4cqw', width: '16cqw', aspectRatio: '4/5', border: '.5cqw solid #EEE8DD', boxShadow: '0 1cqw 3cqw rgba(0,0,0,.25)' }}>
          <Img src="alati-room.jpg" alt="Candlelit dining room with arched openings" />
        </div>
      </div>
    </div>
  )
}

export function AlatiMobile({ name = 'Alati', eager, onNav, onMenu }: MockProps) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: '#EEE8DD', color: '#29261F', fontFamily: '"DM Sans Variable", sans-serif' }}>
      <div className="flex items-center justify-between" style={{ padding: '6cqw' }}>
        <span style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '8cqw', fontWeight: 500 }}>{name}</span>
        {onMenu ? <Burger color="#29261F" onMenu={onMenu} /> : <span style={{ fontSize: '3cqw', letterSpacing: '.2em', textTransform: 'uppercase' }}>Menu</span>}
      </div>
      <div className="relative" style={{ height: '42%', margin: '0 6cqw' }}>
        <Img src="alati-plate.jpg" alt="" eager={eager} sizes="(max-width: 640px) 45vw, 260px" style={{ objectPosition: '70% 50%' }} />
      </div>
      <div style={{ padding: '6cqw' }}>
        <div style={{ fontSize: '2.8cqw', letterSpacing: '.3em', textTransform: 'uppercase', color: '#5C6240' }}>Winter menu</div>
        <div style={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 500, fontSize: '10cqw', lineHeight: 0.98, marginTop: '3cqw' }}>
          Seasonal plates <em>from the coast.</em>
        </div>
        <L to="reserve" onNav={onNav} style={{ display: 'block', width: '100%', marginTop: '6cqw', background: '#29261F', color: '#EEE8DD', padding: '3.6cqw', textAlign: 'center', fontSize: '3.6cqw', fontWeight: 600 }}>Reserve a table</L>
      </div>
    </div>
  )
}

/* ───────────────────────────── Nyxta Bar ───────────────────────────── */

export function NyxtaDesktop({ name = 'Nyxta', eager, onNav }: MockProps) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: '#0E1E22', color: '#EDE6E9', fontFamily: '"DM Sans Variable", sans-serif' }}>
      <Img src="nyxta-glass.jpg" alt="Stirred cocktail glowing under a spotlight on a marble bar" eager={eager} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(10,18,22,.92) 0%, rgba(10,18,22,.55) 45%, rgba(10,18,22,.05) 75%)' }} />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: '2.2cqw 3.2cqw', fontSize: '.95cqw', letterSpacing: '.14em', textTransform: 'uppercase' }}>
        <span className="flex" style={{ gap: '2cqw' }}><L to="drinks" onNav={onNav}>Drinks</L><L to="events" onNav={onNav}>Events</L><L to="visit" onNav={onNav}>Visit</L></span>
        <L to="book" onNav={onNav} style={{ border: '1px solid #D9A1B7', color: '#D9A1B7', padding: '.8cqw 1.6cqw', borderRadius: 99 }}>Book a table</L>
      </div>
      <div className="absolute" style={{ left: '3.2cqw', bottom: '3cqw', right: '40%' }}>
        <div style={{ fontSize: '.9cqw', letterSpacing: '.32em', textTransform: 'uppercase', color: '#D9A1B7' }}>Cocktails · Wed to Sat · from 19:00</div>
        <div style={{ fontFamily: '"Big Shoulders Display Variable", sans-serif', fontWeight: 800, fontSize: '15cqw', lineHeight: 0.8, letterSpacing: '-.01em', textTransform: 'uppercase', marginTop: '1.2cqw' }}>
          {name}
        </div>
        <div className="flex items-end justify-between" style={{ marginTop: '1.6cqw', gap: '2cqw' }}>
          <p style={{ fontSize: '1.15cqw', lineHeight: 1.5, maxWidth: '26cqw', opacity: 0.85 }}>
            Where the night starts. Stirred, shaken and poured under low light.
          </p>
          <div style={{ fontSize: '.9cqw', lineHeight: 1.9, textAlign: 'right', opacity: 0.9 }}>
            <div>Midnight Fig ......... 12</div>
            <div>Salt &amp; Smoke ........ 13</div>
            <div>Night Garden ......... 12</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function NyxtaMobile({ name = 'Nyxta', eager, onNav, onMenu }: MockProps) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: '#0E1E22', color: '#EDE6E9', fontFamily: '"DM Sans Variable", sans-serif' }}>
      <Img src="nyxta-room.jpg" alt="" eager={eager} sizes="(max-width: 640px) 45vw, 260px" style={{ objectPosition: '40% 50%' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(10,18,22,.55) 0%, rgba(10,18,22,.1) 35%, rgba(10,18,22,.92) 75%)' }} />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: '6cqw', fontSize: '3cqw', letterSpacing: '.2em', textTransform: 'uppercase' }}>
        {onMenu ? <Burger color="#EDE6E9" onMenu={onMenu} /> : <span>Drinks</span>}
        <L to="book" onNav={onNav} style={{ color: '#D9A1B7' }}>Book</L>
      </div>
      <div className="absolute inset-x-0 bottom-0" style={{ padding: '6cqw' }}>
        <div style={{ fontSize: '2.8cqw', letterSpacing: '.3em', textTransform: 'uppercase', color: '#D9A1B7' }}>From 19:00</div>
        <div style={{ fontFamily: '"Big Shoulders Display Variable", sans-serif', fontWeight: 800, fontSize: '26cqw', lineHeight: 0.82, textTransform: 'uppercase' }}>{name}</div>
        <L to="book" onNav={onNav} style={{ display: 'block', width: '100%', marginTop: '5cqw', border: '1px solid #D9A1B7', color: '#D9A1B7', padding: '3.4cqw', textAlign: 'center', fontSize: '3.4cqw', letterSpacing: '.14em', textTransform: 'uppercase', borderRadius: 99 }}>Book a table</L>
      </div>
    </div>
  )
}

export const MOCKS: Record<ConceptId, { Desktop: (p: MockProps & { hideChip?: boolean; heroImg?: string }) => React.JSX.Element; Mobile: (p: MockProps) => React.JSX.Element; url: string }> = {
  lino: { Desktop: LinoDesktop, Mobile: LinoMobile, url: 'concepts.kerasma.studio/lino' },
  alati: { Desktop: AlatiDesktop, Mobile: AlatiMobile, url: 'concepts.kerasma.studio/alati' },
  nyxta: { Desktop: NyxtaDesktop, Mobile: NyxtaMobile, url: 'concepts.kerasma.studio/nyxta' },
}
