import { BigIdea } from './components/BigIdea'
import { Different } from './components/Different'
import { Faq } from './components/Faq'
import { Features } from './components/Features'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Nav } from './components/Nav'
import { Offer } from './components/Offer'
import { RequestForm } from './components/RequestForm'
import { Statement } from './components/Statement'
import { Work } from './components/Work'
import { usePauseWhenHidden } from './hooks/useMedia'

export default function App() {
  usePauseWhenHidden()
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="env" aria-hidden="true" />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <BigIdea />
        <Offer />
        <Work />
        <HowItWorks />
        <Different />
        <Features />
        <Statement />
        <Faq />
        <FinalCta />
        <RequestForm />
      </main>
      <Footer />
    </>
  )
}
