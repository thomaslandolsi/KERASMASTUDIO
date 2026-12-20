import { useLayoutEffect, useRef, useState } from 'react'
import type { ConceptId } from '../../content'
import { AlatiDesktop, AlatiMobile, Burger, Img, L, LinoDesktop, LinoMobile, NyxtaDesktop, NyxtaMobile } from './Mocks'

/**
 * The three concepts as small websites you can scroll and click through, inside the
 * concept dialog: the hero from Mocks.tsx, then the sections a real visitor looks for.
 * Same rule as the mocks: every size is in cqw, `m` picks the phone layout.
 * The copy stays in English on purpose: these are fictional client sites, not Kerasma pages.
 */

type BodyProps = { m: boolean; go: (to: string) => void; onMenu: () => void }
type NavItem = { label: string; to: string }
type Theme = { bg: string; fg: string; accent: string; display: string; displayStyle?: React.CSSProperties; line: string }

const SANS = '"DM Sans Variable", sans-serif'
const px = (m: boolean) => (d: number, mo: number) => `${m ? mo : d}cqw`

/** The first screen: exactly one view tall, like the real site's hero. */
function Hero({ children }: { children: React.ReactNode }) {
  return (
    <div data-sec="top" className="relative" style={{ height: 'var(--cs-h)' }}>
      {children}
    </div>
  )
}

/** Stylised street map, no tiles and no third-party request. */
function MapArt({ bg, road, block, pin, label, m }: { bg: string; road: string; block: string; pin: string; label: React.ReactNode; m: boolean }) {
  const u = px(m)
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: bg, borderRadius: u(1.4, 4) }}>
      <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-5 78 C40 70 70 92 120 66 S190 40 210 46" stroke={road} strokeWidth="8" fill="none" />
        <path d="M58 -5 L76 125 M142 -5 L128 125 M-5 26 L210 36" stroke={road} strokeWidth="4.5" fill="none" />
        <path d="M-5 108 L210 98" stroke={road} strokeWidth="3" fill="none" opacity=".7" />
        <rect x="86" y="8" width="34" height="18" rx="3" fill={block} />
        <rect x="150" y="52" width="40" height="26" rx="3" fill={block} />
        <rect x="12" y="40" width="36" height="22" rx="3" fill={block} />
      </svg>
      <span className="absolute flex items-center justify-center rounded-full" style={{ left: '47%', top: '36%', width: u(2.4, 7), height: u(2.4, 7), background: pin, boxShadow: `0 0 0 ${u(0.8, 2.2)} ${pin}33` }}>
        <span className="rounded-full" style={{ width: u(0.8, 2.4), height: u(0.8, 2.4), background: '#fff' }} />
      </span>
      <span className="absolute" style={{ left: u(1.4, 4), bottom: u(1.2, 3.4), fontSize: u(0.95, 3.2), background: 'rgba(255,255,255,.9)', color: '#222', borderRadius: 99, padding: `${u(0.45, 1.3)} ${u(1.1, 3.2)}` }}>
        {label}
      </span>
    </div>
  )
}

/* ───────────────────────────── Lino Coffee House ───────────────────────────── */

const LINO: Theme = { bg: '#F3EDE2', fg: '#2E2119', accent: '#C98B4E', display: '"Instrument Serif", serif', line: '1px solid rgba(46,33,25,.14)' }
const LINO_NAV: NavItem[] = [
  { label: 'Menu', to: 'menu' },
  { label: 'Story', to: 'story' },
  { label: 'Visit', to: 'visit' },
  { label: 'Gift cards', to: 'gift' },
]

function LinoBody({ m, go, onMenu }: BodyProps) {
  const u = px(m)
  const T = LINO
  const h2: React.CSSProperties = { fontFamily: T.display, fontSize: u(4.8, 12), lineHeight: 1, letterSpacing: '-.01em' }
  const eyebrow: React.CSSProperties = { fontSize: u(0.85, 2.9), letterSpacing: '.3em', textTransform: 'uppercase', color: '#A8703C', fontWeight: 600 }
  const body: React.CSSProperties = { fontSize: u(1.3, 4.1), lineHeight: 1.6 }
  const sec: React.CSSProperties = { padding: `${u(7, 13)} ${u(5, 7)}` }
  const menu = [
    { h: 'Coffee', items: [['Espresso', '2.20'], ['Flat white', '3.40'], ['Filter of the day', '3.80'], ['Cardamom latte', '4.20']] },
    { h: 'Bakery', items: [['Butter croissant', '2.60'], ['Cardamom bun', '3.20'], ['Sourdough, butter & jam', '4.50']] },
    { h: 'Brunch', items: [['Eggs on sourdough', '8.50'], ['Granola, yoghurt, honey', '7.00'], ['Seasonal tartine', '9.50']] },
  ]
  return (
    <div style={{ background: T.bg, color: T.fg, fontFamily: SANS }}>
      <Hero>{m ? <LinoMobile eager onNav={go} onMenu={onMenu} /> : <LinoDesktop eager onNav={go} />}</Hero>

      <section data-sec="menu" style={sec}>
        <div className="flex items-end justify-between" style={{ gap: u(2, 4), flexWrap: 'wrap' }}>
          <div>
            <div style={eyebrow}>Served all day</div>
            <div style={{ ...h2, marginTop: u(1.2, 3) }}>The menu</div>
          </div>
          <div style={{ ...body, opacity: 0.7, fontSize: u(1.1, 3.5) }}>Oat and almond milk at no extra cost</div>
        </div>
        <div className="grid" style={{ gridTemplateColumns: m ? '1fr' : 'repeat(3, 1fr)', gap: u(4, 8), marginTop: u(4, 8) }}>
          {menu.map((col) => (
            <div key={col.h}>
              <div style={{ fontFamily: T.display, fontStyle: 'italic', fontSize: u(2.2, 7), borderBottom: T.line, paddingBottom: u(0.9, 2.4) }}>{col.h}</div>
              {col.items.map(([n, p]) => (
                <div key={n} className="flex items-baseline justify-between" style={{ ...body, padding: `${u(0.9, 2.6)} 0`, borderBottom: T.line, gap: u(1, 3) }}>
                  <span>{n}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums', opacity: 0.75 }}>{p}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section data-sec="story" className="grid" style={{ gridTemplateColumns: m ? '1fr' : '1fr 1fr', background: '#EAE1D2' }}>
        <div className="relative" style={{ minHeight: m ? '70cqw' : '38cqw' }}>
          <Img src="lino-table.jpg" alt="A window table with coffee and a pastry" sizes="(max-width: 900px) 60vw, 40vw" style={{ objectPosition: '50% 60%' }} />
        </div>
        <div className="flex flex-col justify-center" style={sec}>
          <div style={eyebrow}>Our story</div>
          <div style={{ ...h2, marginTop: u(1.2, 3) }}>
            A small room, <em>a big window.</em>
          </div>
          <p style={{ ...body, marginTop: u(2, 5), maxWidth: m ? 'none' : '34cqw' }}>
            Lino opened in an old bakery in the Old Town. We roast in small batches, bake every morning and keep the music low, so the only rush is the espresso.
          </p>
          <div style={{ fontFamily: T.display, fontStyle: 'italic', fontSize: u(1.7, 5.2), marginTop: u(2.4, 6), color: '#A8703C' }}>Ana &amp; Petros, owners</div>
        </div>
      </section>

      <section data-sec="visit" style={sec}>
        <div style={eyebrow}>Visit</div>
        <div style={{ ...h2, marginTop: u(1.2, 3) }}>Find the green door.</div>
        <div className="grid" style={{ gridTemplateColumns: m ? '1fr' : '0.9fr 1.1fr', gap: u(4, 7), marginTop: u(4, 7), alignItems: 'stretch' }}>
          <div>
            {[
              ['Monday to Friday', '7:30 to 16:00'],
              ['Saturday & Sunday', '8:00 to 17:00'],
            ].map(([d, h]) => (
              <div key={d} className="flex justify-between" style={{ ...body, padding: `${u(1, 2.8)} 0`, borderBottom: T.line, gap: u(1, 3) }}>
                <span>{d}</span>
                <span style={{ fontWeight: 600 }}>{h}</span>
              </div>
            ))}
            <p style={{ ...body, marginTop: u(2.4, 5) }}>
              12 Lemon Tree Lane, Old Town
              <br />
              <span style={{ opacity: 0.7 }}>Two minutes from the main square</span>
            </p>
            <div className="flex" style={{ gap: u(1, 2.6), marginTop: u(2.4, 5), fontSize: u(1.1, 3.6), fontWeight: 600, flexWrap: 'wrap' }}>
              <span style={{ background: T.accent, color: '#FFF8EE', borderRadius: 99, padding: `${u(0.95, 3)} ${u(1.9, 5)}` }}>Get directions</span>
              <span style={{ border: '1px solid rgba(46,33,25,.35)', borderRadius: 99, padding: `${u(0.95, 3)} ${u(1.9, 5)}` }}>Call us</span>
            </div>
          </div>
          <div style={{ height: m ? '56cqw' : 'auto', minHeight: m ? 0 : '24cqw' }}>
            <MapArt m={m} bg="#E7DCC8" road="#F7F1E6" block="#D8CBB3" pin={T.accent} label={<><b>Lino</b> · Old Town</>} />
          </div>
        </div>
      </section>

      <section data-sec="gift" className="flex items-center justify-between" style={{ ...sec, background: T.accent, color: '#FFF8EE', flexDirection: m ? 'column' : 'row', alignItems: m ? 'flex-start' : 'center', gap: u(3, 5) }}>
        <div>
          <div style={{ ...eyebrow, color: '#FFF1DF' }}>Gift cards</div>
          <div style={{ ...h2, marginTop: u(1.2, 3), fontSize: u(4, 10.5) }}>Give someone a slow morning.</div>
          <p style={{ ...body, marginTop: u(1.4, 3.4), opacity: 0.9 }}>From 15 euros, valid for a year, sent by email.</p>
        </div>
        <span style={{ background: '#FFF8EE', color: T.fg, borderRadius: 99, padding: `${u(1.1, 3.2)} ${u(2.2, 5.4)}`, fontSize: u(1.15, 3.7), fontWeight: 600, whiteSpace: 'nowrap' }}>Buy a gift card</span>
      </section>

      <footer className="flex items-center justify-between" style={{ padding: `${u(3, 8)} ${u(5, 7)}`, fontSize: u(0.95, 3.1), flexWrap: 'wrap', gap: u(1, 2.6) }}>
        <L to="top" onNav={go} style={{ fontFamily: T.display, fontSize: u(2.2, 7) }}>lino</L>
        <span style={{ opacity: 0.65 }}>@lino.coffee · Concept by Kerasma Studio</span>
      </footer>
    </div>
  )
}

/* ───────────────────────────── Alati Kitchen ───────────────────────────── */

const ALATI: Theme = { bg: '#EEE8DD', fg: '#29261F', accent: '#5C6240', display: '"Cormorant Garamond", serif', displayStyle: { fontWeight: 500 }, line: '1px solid rgba(41,38,31,.16)' }
const ALATI_NAV: NavItem[] = [
  { label: 'Menu', to: 'menu' },
  { label: 'Wine', to: 'wine' },
  { label: 'Private dining', to: 'private' },
  { label: 'Reserve', to: 'reserve' },
]

function AlatiBody({ m, go, onMenu }: BodyProps) {
  const u = px(m)
  const T = ALATI
  const h2: React.CSSProperties = { fontFamily: T.display, fontWeight: 500, fontSize: u(4.6, 11.5), lineHeight: 0.98, letterSpacing: '-.01em' }
  const eyebrow: React.CSSProperties = { fontSize: u(0.8, 2.8), letterSpacing: '.3em', textTransform: 'uppercase', color: T.accent }
  const body: React.CSSProperties = { fontSize: u(1.2, 4), lineHeight: 1.6 }
  const sec: React.CSSProperties = { padding: `${u(7, 13)} ${u(4.4, 7)}` }
  const courses = [
    { h: 'To start', items: [['Sea bream crudo, citrus, fennel', '14'], ['Grilled octopus, fava, capers', '16'], ['Wild greens, aged feta, olive oil', '9']] },
    { h: 'From the fire', items: [['Catch of the day, lemon and herbs', '26'], ['Slow lamb, orzo, tomato', '24'], ['Charred aubergine, tahini, pine nuts', '18']] },
    { h: 'To finish', items: [['Loukoumades, thyme honey', '8'], ['Sheep yoghurt, quince, walnuts', '8']] },
  ]
  const wines = [
    ['Xynisteri', 'Paphos hills, 2023', '8 / 38'],
    ['Maratheftiko', 'Pitsilia, 2021', '10 / 46'],
    ['Assyrtiko', 'Santorini, 2023', '11 / 52'],
    ['Commandaria', 'Sweet, by the glass', '9'],
  ]
  return (
    <div style={{ background: T.bg, color: T.fg, fontFamily: SANS }}>
      <Hero>{m ? <AlatiMobile eager onNav={go} onMenu={onMenu} /> : <AlatiDesktop eager onNav={go} />}</Hero>

      <section data-sec="menu" className="grid" style={{ ...sec, gridTemplateColumns: m ? '1fr' : '1.25fr 0.75fr', gap: u(5, 8) }}>
        <div>
          <div style={eyebrow}>No. 08 · Winter menu</div>
          <div style={{ ...h2, marginTop: u(1.4, 3) }}>
            From the boats <em>and the hills.</em>
          </div>
          {courses.map((c) => (
            <div key={c.h} style={{ marginTop: u(3.4, 8) }}>
              <div style={{ ...eyebrow, color: T.fg, opacity: 0.6 }}>{c.h}</div>
              {c.items.map(([n, p]) => (
                <div key={n} className="flex items-baseline justify-between" style={{ padding: `${u(1, 2.8)} 0`, borderBottom: T.line, gap: u(1.4, 3) }}>
                  <span style={{ fontFamily: T.display, fontSize: u(1.9, 5.6), fontWeight: 500, lineHeight: 1.15 }}>{n}</span>
                  <span style={{ ...body, fontVariantNumeric: 'tabular-nums' }}>{p}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        {!m && (
          <div className="relative" style={{ minHeight: '40cqw' }}>
            <Img src="alati-plate.jpg" alt="Sea bream crudo with citrus on a stone plate" sizes="30vw" style={{ objectPosition: '60% 50%' }} />
          </div>
        )}
      </section>

      <section data-sec="wine" style={{ ...sec, background: '#29261F', color: '#EEE8DD' }}>
        <div style={{ ...eyebrow, color: '#B9BE95' }}>Wine</div>
        <div style={{ ...h2, marginTop: u(1.4, 3) }}>
          A short list, <em>poured by the glass.</em>
        </div>
        <div className="grid" style={{ gridTemplateColumns: m ? '1fr' : '1fr 1fr', columnGap: u(5, 0), marginTop: u(4, 7) }}>
          {wines.map(([n, o, p]) => (
            <div key={n} className="flex items-baseline justify-between" style={{ padding: `${u(1.3, 3.4)} 0`, borderBottom: '1px solid rgba(238,232,221,.16)', gap: u(1.4, 3) }}>
              <span>
                <span style={{ fontFamily: T.display, fontSize: u(2, 6), fontWeight: 500 }}>{n}</span>
                <span style={{ display: 'block', fontSize: u(1, 3.3), opacity: 0.65, marginTop: u(0.3, 1) }}>{o}</span>
              </span>
              <span style={{ ...body, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{p}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: u(1, 3.3), opacity: 0.6, marginTop: u(2.4, 5) }}>Glass / bottle. Natural and low-intervention wines, most of them from the island.</p>
      </section>

      <section data-sec="private" className="relative" style={{ minHeight: m ? '150cqw' : '48cqw' }}>
        <Img src="alati-room.jpg" alt="Candlelit dining room with arched openings" sizes="(max-width: 900px) 60vw, 70vw" />
        <div className="absolute inset-0" style={{ background: m ? 'linear-gradient(180deg, rgba(20,18,14,0) 30%, rgba(20,18,14,.85))' : 'linear-gradient(90deg, rgba(20,18,14,.9) 0%, rgba(20,18,14,.7) 38%, rgba(20,18,14,.1) 72%)' }} />
        <div className="absolute" style={{ left: u(4.4, 7), right: m ? '7cqw' : 'auto', bottom: u(5, 9), width: m ? 'auto' : '38cqw', color: '#EEE8DD' }}>
          <div style={{ ...eyebrow, color: '#D7D9BF' }}>Private dining</div>
          <div style={{ ...h2, marginTop: u(1.4, 3) }}>
            Up to 18 guests, <em>under the arches.</em>
          </div>
          <p style={{ ...body, marginTop: u(1.8, 4), opacity: 0.88 }}>Set menus for birthdays, families and long dinners that nobody wants to end.</p>
        </div>
      </section>

      <section data-sec="reserve" style={sec}>
        <div style={eyebrow}>Reservations</div>
        <div style={{ ...h2, marginTop: u(1.4, 3) }}>Reserve a table.</div>
        <div className="grid" style={{ gridTemplateColumns: m ? '1fr 1fr' : 'repeat(3, 1fr) auto', gap: u(1.2, 3), marginTop: u(4, 7), alignItems: 'end' }}>
          {[
            ['Date', 'Friday'],
            ['Time', '20:30'],
            ['Guests', '2 people'],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: u(0.85, 2.9), letterSpacing: '.14em', textTransform: 'uppercase', opacity: 0.6 }}>{l}</div>
              <div style={{ ...body, marginTop: u(0.6, 1.6), border: T.line, padding: `${u(1, 2.8)} ${u(1.2, 3.2)}`, background: '#F6F2EA' }}>{v}</div>
            </div>
          ))}
          <span style={{ gridColumn: m ? '1 / -1' : 'auto', background: T.fg, color: T.bg, padding: `${u(1.2, 3.6)} ${u(2.4, 4)}`, textAlign: 'center', fontSize: u(1.1, 3.6), fontWeight: 600, whiteSpace: 'nowrap' }}>Find a table</span>
        </div>
        <div className="flex justify-between" style={{ fontSize: u(1, 3.3), opacity: 0.7, marginTop: u(3, 6), gap: u(2, 3), flexWrap: 'wrap' }}>
          <span>Tuesday to Sunday · 19:00 to 23:30</span>
          <span>Limassol Marina</span>
        </div>
      </section>

      <footer className="flex items-center justify-between" style={{ padding: `${u(3, 8)} ${u(4.4, 7)}`, borderTop: T.line, fontSize: u(0.95, 3.1), flexWrap: 'wrap', gap: u(1, 2.6) }}>
        <L to="top" onNav={go} style={{ fontFamily: T.display, fontStyle: 'italic', fontSize: u(2.2, 7), fontWeight: 500 }}>Alati</L>
        <span style={{ opacity: 0.65 }}>@alati.kitchen · Concept by Kerasma Studio</span>
      </footer>
    </div>
  )
}

/* ───────────────────────────── Nyxta Bar ───────────────────────────── */

const NYXTA: Theme = { bg: '#0E1E22', fg: '#EDE6E9', accent: '#D9A1B7', display: '"Big Shoulders Display Variable", sans-serif', displayStyle: { fontWeight: 800, textTransform: 'uppercase' }, line: '1px solid rgba(237,230,233,.14)' }
const NYXTA_NAV: NavItem[] = [
  { label: 'Drinks', to: 'drinks' },
  { label: 'Events', to: 'events' },
  { label: 'Visit', to: 'visit' },
  { label: 'Book a table', to: 'book' },
]

function NyxtaBody({ m, go, onMenu }: BodyProps) {
  const u = px(m)
  const T = NYXTA
  const h2: React.CSSProperties = { fontFamily: T.display, fontWeight: 800, textTransform: 'uppercase', fontSize: u(6.4, 16), lineHeight: 0.86, letterSpacing: '-.005em' }
  const eyebrow: React.CSSProperties = { fontSize: u(0.85, 2.9), letterSpacing: '.32em', textTransform: 'uppercase', color: T.accent }
  const body: React.CSSProperties = { fontSize: u(1.2, 4), lineHeight: 1.6 }
  const sec: React.CSSProperties = { padding: `${u(7, 13)} ${u(4, 7)}` }
  const drinks = [
    ['Midnight Fig', 'Fig leaf gin, white vermouth, black fig', '12'],
    ['Salt & Smoke', 'Mezcal, pink grapefruit, sea salt', '13'],
    ['Night Garden', 'Gin, rose, cucumber, tonic', '12'],
    ['Carob Old Fashioned', 'Rye, carob syrup, orange bitters', '13'],
    ['Hibiscus Spritz', 'Zero proof: hibiscus, citrus, soda', '8'],
  ]
  const events = [
    ['Wed', 'Vinyl night', 'Records from the bar’s own shelf'],
    ['Thu', 'Live jazz trio', 'Two sets, from 21:00'],
    ['Fri', 'Guest DJ', 'Disco, funk and late soul'],
    ['Sat', 'Late night', 'Open until 03:00'],
  ]
  return (
    <div style={{ background: T.bg, color: T.fg, fontFamily: SANS }}>
      <Hero>{m ? <NyxtaMobile eager onNav={go} onMenu={onMenu} /> : <NyxtaDesktop eager onNav={go} />}</Hero>

      <section data-sec="drinks" className="grid" style={{ ...sec, gridTemplateColumns: m ? '1fr' : '0.8fr 1.2fr', gap: u(5, 8) }}>
        {!m && (
          <div className="relative" style={{ minHeight: '44cqw' }}>
            <Img src="nyxta-glass.jpg" alt="Stirred cocktail glowing under a spotlight" sizes="30vw" style={{ objectPosition: '55% 50%' }} />
          </div>
        )}
        <div>
          <div style={eyebrow}>Signature drinks</div>
          <div style={{ ...h2, marginTop: u(1.2, 3) }}>Stirred, shaken, poured slow.</div>
          <div style={{ marginTop: u(3.6, 7) }}>
            {drinks.map(([n, d, p]) => (
              <div key={n} className="flex items-baseline justify-between" style={{ padding: `${u(1.3, 3.4)} 0`, borderBottom: T.line, gap: u(1.4, 3) }}>
                <span>
                  <span style={{ fontFamily: T.display, fontWeight: 700, textTransform: 'uppercase', fontSize: u(2.2, 6.4), letterSpacing: '.02em' }}>{n}</span>
                  <span style={{ display: 'block', fontSize: u(1.05, 3.4), opacity: 0.7, marginTop: u(0.3, 1) }}>{d}</span>
                </span>
                <span style={{ ...body, color: T.accent, fontVariantNumeric: 'tabular-nums' }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-sec="events" style={{ ...sec, background: '#132A30' }}>
        <div style={eyebrow}>This week</div>
        <div style={{ ...h2, marginTop: u(1.2, 3) }}>Every night has a sound.</div>
        <div className="grid" style={{ gridTemplateColumns: m ? '1fr' : 'repeat(4, 1fr)', gap: u(1.4, 3), marginTop: u(4, 7) }}>
          {events.map(([d, t, s]) => (
            <div key={d} style={{ border: T.line, borderRadius: u(1, 3), padding: u(2, 5) }}>
              <div style={{ fontFamily: T.display, fontWeight: 800, textTransform: 'uppercase', fontSize: u(3.4, 9), color: T.accent, lineHeight: 0.9 }}>{d}</div>
              <div style={{ fontSize: u(1.3, 4.3), fontWeight: 600, marginTop: u(1.4, 3) }}>{t}</div>
              <div style={{ fontSize: u(1.05, 3.4), opacity: 0.7, marginTop: u(0.5, 1.4) }}>{s}</div>
            </div>
          ))}
        </div>
      </section>

      <section data-sec="visit" className="relative" style={{ minHeight: m ? '150cqw' : '46cqw' }}>
        <Img src="nyxta-room.jpg" alt="Low-lit bar room with velvet seats" sizes="(max-width: 900px) 60vw, 70vw" />
        <div className="absolute inset-0" style={{ background: m ? 'linear-gradient(180deg, rgba(10,18,22,.2), rgba(10,18,22,.92) 70%)' : 'linear-gradient(90deg, rgba(10,18,22,.92) 10%, rgba(10,18,22,.2) 70%)' }} />
        <div className="absolute" style={{ left: u(4, 7), right: m ? '7cqw' : 'auto', bottom: u(5, 9), width: m ? 'auto' : '40cqw' }}>
          <div style={eyebrow}>Visit</div>
          <div style={{ ...h2, marginTop: u(1.2, 3) }}>Behind the old market.</div>
          {[
            ['Wednesday to Friday', '19:00 to 02:00'],
            ['Saturday', '19:00 to 03:00'],
          ].map(([d, h]) => (
            <div key={d} className="flex justify-between" style={{ ...body, padding: `${u(1, 2.8)} 0`, borderBottom: T.line, gap: u(1, 3) }}>
              <span>{d}</span>
              <span style={{ fontWeight: 600 }}>{h}</span>
            </div>
          ))}
          <p style={{ ...body, marginTop: u(1.8, 4), opacity: 0.8 }}>Old Nicosia · look for the pink light above the door</p>
        </div>
      </section>

      <section data-sec="book" className="flex items-center justify-between" style={{ ...sec, flexDirection: m ? 'column' : 'row', alignItems: m ? 'flex-start' : 'center', gap: u(3, 5) }}>
        <div>
          <div style={eyebrow}>Tables</div>
          <div style={{ ...h2, marginTop: u(1.2, 3) }}>Save your seat.</div>
          <p style={{ ...body, marginTop: u(1.4, 3.4), opacity: 0.8 }}>Walk-ins welcome. Book ahead for Friday and Saturday.</p>
        </div>
        <span style={{ border: `1px solid ${T.accent}`, color: T.bg, background: T.accent, borderRadius: 99, padding: `${u(1.2, 3.4)} ${u(2.6, 6)}`, fontSize: u(1.1, 3.6), letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 700, whiteSpace: 'nowrap' }}>Book a table</span>
      </section>

      <footer className="flex items-center justify-between" style={{ padding: `${u(3, 8)} ${u(4, 7)}`, borderTop: T.line, fontSize: u(0.95, 3.1), flexWrap: 'wrap', gap: u(1, 2.6) }}>
        <L to="top" onNav={go} style={{ fontFamily: T.display, fontWeight: 800, textTransform: 'uppercase', fontSize: u(2.6, 8) }}>Nyxta</L>
        <span style={{ opacity: 0.65 }}>@nyxta.bar · Concept by Kerasma Studio</span>
      </footer>
    </div>
  )
}

/* ───────────────────────────── Shared chrome ───────────────────────────── */

const SITES: Record<ConceptId, { Body: (p: BodyProps) => React.JSX.Element; nav: NavItem[]; theme: Theme; logo: string; logoStyle: React.CSSProperties }> = {
  lino: { Body: LinoBody, nav: LINO_NAV, theme: LINO, logo: 'lino', logoStyle: { fontFamily: LINO.display } },
  alati: { Body: AlatiBody, nav: ALATI_NAV, theme: ALATI, logo: 'Alati', logoStyle: { fontFamily: ALATI.display, fontStyle: 'italic', fontWeight: 500 } },
  nyxta: { Body: NyxtaBody, nav: NYXTA_NAV, theme: NYXTA, logo: 'Nyxta', logoStyle: { fontFamily: NYXTA.display, fontWeight: 800, textTransform: 'uppercase' } },
}

/**
 * A concept site you can explore: scrolls inside its frame, its links jump to sections,
 * a compact header appears once past the first screen, and the phone version has a menu.
 */
export function ConceptSite({ id, mobile = false, label }: { id: ConceptId; mobile?: boolean; label: string }) {
  const S = SITES[id]
  const T = S.theme
  const sc = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [h, setH] = useState(0)
  const [stuck, setStuck] = useState(false)
  const [menu, setMenu] = useState(false)
  const u = px(mobile)

  useLayoutEffect(() => {
    const el = sc.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(el.clientHeight))
    ro.observe(el)
    setH(el.clientHeight)
    return () => ro.disconnect()
  }, [])

  const go = (to: string) => {
    setMenu(false)
    const el = sc.current
    if (!el) return
    const target = to === 'top' ? null : el.querySelector<HTMLElement>(`[data-sec="${to}"]`)
    const offset = bar.current?.offsetHeight ?? 0
    const top = target ? target.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - offset + 1 : 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }

  const linkStyle: React.CSSProperties = { fontSize: u(1, 3.4), letterSpacing: id === 'lino' ? 0 : '.12em', textTransform: id === 'lino' ? 'none' : 'uppercase' }
  const cta = S.nav[S.nav.length - 1]

  return (
    <div className="absolute inset-0 isolate">
      <div
        ref={sc}
        onScroll={(e) => setStuck(e.currentTarget.scrollTop > e.currentTarget.clientHeight * 0.72)}
        className="cs-scroll absolute inset-0 overflow-y-auto overscroll-contain"
        style={{ ['--cs-h' as string]: `${h || 400}px`, background: T.bg }}
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        <S.Body m={mobile} go={go} onMenu={() => setMenu(true)} />
      </div>

      {/* Compact header once past the first screen, like the real site would have. */}
      <div
        ref={bar}
        inert={!stuck}
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between transition-[opacity,transform] duration-300"
        style={{
          padding: mobile ? '10cqw 6cqw 3.4cqw' : '1.3cqw 3.4cqw',
          // Solid, no backdrop blur: a blurred layer escapes the phone screen's rounded corners.
          background: T.bg,
          color: T.fg,
          borderBottom: T.line,
          opacity: stuck ? 1 : 0,
          transform: stuck ? 'none' : 'translateY(-100%)',
          fontFamily: SANS,
        }}
      >
        <button type="button" className="cs-link" onClick={() => go('top')} style={{ ...S.logoStyle, fontSize: u(2.1, 7.4), lineHeight: 1 }}>
          {S.logo}
        </button>
        {mobile ? (
          <Burger color={T.fg} onMenu={() => setMenu(true)} />
        ) : (
          <div className="flex items-center" style={{ gap: '2.4cqw' }}>
            {S.nav.slice(0, -1).map((n) => (
              <button key={n.to} type="button" className="cs-link" onClick={() => go(n.to)} style={linkStyle}>{n.label}</button>
            ))}
            <button type="button" className="cs-link" onClick={() => go(cta.to)} style={{ ...linkStyle, background: T.fg, color: T.bg, borderRadius: id === 'alati' ? 0 : 99, padding: '.7cqw 1.4cqw', fontWeight: 600 }}>
              {cta.label}
            </button>
          </div>
        )}
      </div>

      {/* Phone menu */}
      {mobile && menu && (
        <div className="absolute inset-0 z-20 flex flex-col" style={{ background: T.bg, color: T.fg, padding: '12cqw 7cqw 8cqw', fontFamily: SANS }} role="dialog" aria-label={`${S.logo} menu`}>
          <div className="flex items-center justify-between">
            <span style={{ ...S.logoStyle, fontSize: '7.4cqw', lineHeight: 1 }}>{S.logo}</span>
            <button type="button" className="cs-link" onClick={() => setMenu(false)} aria-label="Close the site menu" style={{ fontSize: '7cqw', lineHeight: 1, padding: '2cqw', margin: '-2cqw' }}>
              ×
            </button>
          </div>
          <div className="flex flex-col" style={{ marginTop: '12cqw', gap: '1cqw' }}>
            {S.nav.map((n) => (
              <button key={n.to} type="button" className="cs-link" onClick={() => go(n.to)} style={{ ...S.logoStyle, textAlign: 'left', fontSize: '10cqw', lineHeight: 1.15, padding: '2cqw 0', borderBottom: T.line }}>
                {n.label}
              </button>
            ))}
          </div>
          <div className="mt-auto" style={{ fontSize: '3.2cqw', opacity: 0.6 }}>Concept by Kerasma Studio</div>
        </div>
      )}
    </div>
  )
}
