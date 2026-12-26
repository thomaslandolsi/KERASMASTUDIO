import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { CTA, NAV, INSTAGRAM_HANDLE, INSTAGRAM_URL, CONTACT_EMAIL, UI } from '../content'
import { LANG, otherLangHref } from '../i18n'
import { FROM } from '../source'
import { useCurrentSection } from '../hooks/useCurrentSection'
import { Logo } from './Logo'
import { SlidingPill } from './SlidingPill'

const HREFS = NAV.map((n) => n.href)

/** Greek labels are longer: the full menu bar waits until 1280px there. Full class names so Tailwind sees them. */
const WIDE = LANG === 'el' ? { show: 'xl:flex', hide: 'xl:hidden' } : { show: 'lg:flex', hide: 'lg:hidden' }

/** EN | ΕΛ: the current language is plain text, the other one links to the same section. */
function LangSwitch() {
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.location.href = otherLangHref(`${FROM ? `?from=${FROM}` : ''}${window.location.hash}`)
  }
  const cur = LANG === 'el' ? 'ΕΛ' : 'EN'
  const items = LANG === 'el' ? [UI.otherLang.short, cur] : [cur, UI.otherLang.short]
  return (
    <div className="flex items-center rounded-full border border-navy/15 p-1 text-[13px] font-bold tracking-[0.06em] text-navy" role="group" aria-label={UI.langAria}>
      {items.map((l) =>
        l === cur ? (
          <span key={l} aria-current="true" className="inline-flex h-8 min-w-[38px] items-center justify-center rounded-full bg-navy px-2.5 text-cream">{l}</span>
        ) : (
          <a key={l} href={otherLangHref()} onClick={go} hrefLang={LANG === 'el' ? 'en' : 'el'} lang={LANG === 'el' ? 'en' : 'el'} className="focus-navy inline-flex h-8 min-w-[38px] items-center justify-center rounded-full px-2.5 transition-colors hover:bg-navy/8" aria-label={UI.otherLang.label}>{l}</a>
        ),
      )}
    </div>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [current, goTo] = useCurrentSection(HREFS)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let last = false
    const on = () => {
      const s = window.scrollY > 12
      if (s !== last) {
        last = s
        setScrolled(s)
      }
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = 'hidden'
    // Focus goes to the panel, not its first link: no ring around "Home" when it opens.
    panel.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
      if (e.key === 'Tab' && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>('a,button')]
        const a = f[0]
        const z = f[f.length - 1]
        if (e.shiftKey && (document.activeElement === a || document.activeElement === panel.current)) {
          e.preventDefault()
          z.focus()
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault()
          a.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)
  const toggle = () => {
    const b = menuBtn.current?.getBoundingClientRect()
    if (b && panel.current && !open) panel.current.style.setProperty('--ox', `${b.left + b.width / 2 - panel.current.offsetLeft}px`)
    setOpen(!open)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="absolute inset-0 transition-[background-color,box-shadow] duration-500"
        // Near-solid cream once scrolled, so the logo never sits on a photo. No opacity fade
        // on the blurred layer: iOS Safari can drop the backdrop (and the colour) when both are animated.
        style={{
          backgroundColor: scrolled || open ? 'rgb(246 243 235 / 0.94)' : 'rgb(246 243 235 / 0)',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 rgb(23 43 69 / 0.08)' : 'none',
        }}
        aria-hidden="true"
      />
      <nav aria-label={UI.navAria} className="relative mx-auto flex h-[var(--nav-h)] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-[max(24px,4.2vw)]">
        <a href="#top" className="tap focus-navy rounded-md" aria-label={UI.homeAria}>
          <Logo className="text-[27px] sm:text-[30px]" />
        </a>
        <ul className={`relative hidden items-center gap-1 ${WIDE.show}`}>
          <SlidingPill active={current} className="inset-y-0 bg-navy/8" />
          {NAV.map((n, i) => (
            <li key={n.href} data-tab className="relative flex">
              <a href={n.href} onClick={() => goTo(i)} aria-current={current === i ? 'location' : undefined} className="focus-navy whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] font-medium text-navy lg:px-2.5 xl:px-3.5">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <a href="#request" className="btn btn-primary btn-sm hidden sm:inline-flex">
            {CTA} <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            className={`focus-navy inline-flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-navy/5 ${WIDE.hide}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? UI.closeMenu : UI.openMenu}
            onClick={toggle}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: grows out of its button. The veil behind closes it. */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[var(--nav-h)] bg-navy/30 transition-opacity duration-300 ${WIDE.hide} ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        ref={panel}
        tabIndex={-1}
        style={{ outline: 'none', borderRadius: 28 }}
        className={`grow-menu on-dark fixed left-3 right-3 top-[calc(var(--nav-h)+8px)] max-h-[calc(100dvh-var(--nav-h)-20px)] overflow-y-auto overscroll-contain rounded-[28px] bg-navy px-6 pb-6 pt-3 text-cream shadow-[0_30px_70px_-20px_rgb(10_18_30/0.6)] sm:left-auto sm:right-6 sm:w-[400px] ${WIDE.hide} ${open ? 'is-open' : ''}`}
        inert={!open}
        role="group"
        aria-label={UI.menuAria}
      >
        <ul className="flex flex-col">
          {NAV.map((n, i) => (
            <li key={n.href} className="grow-row border-b border-cream/10" style={{ '--i': i } as React.CSSProperties}>
              <a
                href={n.href}
                onClick={() => { goTo(i); close() }}
                className="flex items-center py-3.5 font-display text-[26px] font-extrabold tracking-[-0.03em]"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="grow-row mt-6" style={{ '--i': NAV.length } as React.CSSProperties}>
          <a href="#request" onClick={close} className="btn btn-primary w-full">
            {CTA} <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="grow-row mt-5 flex flex-col text-[15px] text-powder" style={{ '--i': NAV.length + 1 } as React.CSSProperties}>
          <a href={`mailto:${CONTACT_EMAIL}`} className="py-1.5 hover:text-cream">{CONTACT_EMAIL}</a>
          {INSTAGRAM_URL && <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="py-1.5 hover:text-cream">{INSTAGRAM_HANDLE}</a>}
        </div>
      </div>
    </header>
  )
}
