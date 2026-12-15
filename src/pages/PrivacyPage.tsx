import { Fragment } from 'react'
import { Logo, Slogan } from '../components/Logo'
import { LANG } from '../i18n'
import { POLICY, POLICY_EMAIL } from '../privacy.content'

const T = POLICY[LANG]
const OTHER_HREF = LANG === 'el' ? '../privacy.html' : 'el/privacy.html'
// Each policy page sits next to its language's homepage.
const HOME = './'

/** Turns the contact email and the regulator's address into links inside plain text. */
function linkify(text: string) {
  const re = new RegExp(`(${POLICY_EMAIL.replace(/\./g, '\\.')}|dataprotection\\.gov\\.cy)`, 'g')
  return text.split(re).map((part, i) => {
    if (part === POLICY_EMAIL) return <a key={i} href={`mailto:${POLICY_EMAIL}`} className="text-link font-semibold text-navy">{part}</a>
    if (part === 'dataprotection.gov.cy')
      return <a key={i} href="https://www.dataprotection.gov.cy" target="_blank" rel="noopener noreferrer" className="text-link font-semibold text-navy">{part}</a>
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function PrivacyPage() {
  const cur = LANG === 'el' ? 'ΕΛ' : 'EN'
  const items = LANG === 'el' ? [T.otherLang.short, cur] : [cur, T.otherLang.short]
  return (
    <>
      <header className="border-b border-navy/10 bg-cream">
        <div className="mx-auto flex h-[var(--nav-h)] max-w-[1100px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href={HOME} className="tap focus-navy rounded-md" aria-label={T.homeAria}>
            <Logo className="text-[27px] sm:text-[30px]" />
          </a>
          <div className="flex items-center rounded-full border border-navy/15 p-1 text-[13px] font-bold tracking-[0.06em] text-navy" role="group" aria-label={T.langAria}>
            {items.map((l) =>
              l === cur ? (
                <span key={l} aria-current="true" className="inline-flex h-8 min-w-[38px] items-center justify-center rounded-full bg-navy px-2.5 text-cream">{l}</span>
              ) : (
                <a key={l} href={OTHER_HREF} hrefLang={LANG === 'el' ? 'en' : 'el'} lang={LANG === 'el' ? 'en' : 'el'} aria-label={T.otherLang.label} className="focus-navy inline-flex h-8 min-w-[38px] items-center justify-center rounded-full px-2.5 transition-colors hover:bg-navy/8">{l}</a>
              ),
            )}
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-[1100px] px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        <a href={HOME} className="text-link text-[15px] font-semibold text-navy">← {T.back}</a>
        <h1 className="mt-6 font-display text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-navy">
          {T.title}<span className="kdot" />
        </h1>
        <p className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">{T.intro}</p>
        <p className="mt-4 text-[14.5px] text-ink-2">
          {T.updatedLabel} <span className="font-semibold text-navy">{T.updated}</span>
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label={T.tocLabel} className="lg:sticky lg:top-8 lg:self-start">
            <p className="eyebrow text-ink-2">{T.tocLabel}</p>
            <ol className="mt-4 space-y-2 text-[15px]">
              {T.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-link text-navy">
                    <span className="tabular-nums text-ink-2">{String(i + 1).padStart(2, '0')}</span> {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-12">
            {T.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-8 border-t border-navy/10 pt-8">
                <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-navy sm:text-[28px]">
                  <span className="mr-3 text-[15px] font-semibold tabular-nums text-ink-2">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                <div className="mt-4 max-w-[68ch] space-y-4 text-[16.5px] leading-relaxed text-ink">
                  {s.body.map((b, j) =>
                    'p' in b ? (
                      <p key={j}>{linkify(b.p)}</p>
                    ) : (
                      <ul key={j} className="list-disc space-y-2 pl-5 marker:text-butter">
                        {b.ul.map((li, k) => <li key={k}>{linkify(li)}</li>)}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="on-dark bg-navy text-cream">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Slogan className="text-[22px]" />
          <p className="text-[14px] text-powder-2">
            © {new Date().getFullYear()} Kerasma Studio ·{' '}
            <a href={`mailto:${POLICY_EMAIL}`} className="text-link text-cream">{POLICY_EMAIL}</a>
          </p>
        </div>
      </footer>
    </>
  )
}
