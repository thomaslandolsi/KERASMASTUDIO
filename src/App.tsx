import { useEffect } from 'react'
import { BigIdea } from './components/BigIdea'
import { Different } from './components/Different'
import { Faq } from './components/Faq'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Offer } from './components/Offer'
import { Proof } from './components/Proof'
import { RequestForm } from './components/RequestForm'
import { Statement } from './components/Statement'
import { Work } from './components/Work'
import { usePauseWhenHidden } from './hooks/useMedia'
import { UI } from './content'

export default function App() {
  usePauseWhenHidden()
  // The page is drawn by React after load, so the browser misses a #section in the URL
  // (a shared link, or the EN/ΕΛ switch). Jump there once the sections exist.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    // Fonts and images above can still change heights, so aim again a few times,
    // and stop as soon as the visitor scrolls on their own.
    let user = false
    const stop = () => { user = true }
    const go = () => { if (!user) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' }) }
    const ts = [60, 400, 900, 1600].map((ms) => window.setTimeout(go, ms))
    const evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    evs.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }))
    return () => {
      ts.forEach((t) => window.clearTimeout(t))
      evs.forEach((e) => window.removeEventListener(e, stop))
    }
  }, [])
  return (
    <>
      <a href="#main" className="skip-link">{UI.skip}</a>
      <div className="env" aria-hidden="true" />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Proof />
        <BigIdea />
        <Offer />
        <Work />
        <Different />
        <Features />
        <Statement />
        <Faq />
        <RequestForm />
      </main>
      <Footer />
    </>
  )
}
