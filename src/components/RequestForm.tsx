import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Loader2, Lock, Mail } from 'lucide-react'
import { CONTACT_EMAIL, FORM, WHATSAPP_NUMBER, whatsappUrl } from '../content'
import { LANG, ROOT } from '../i18n'
import { SOURCE } from '../source'
import { useReveal } from '../hooks/useReveal'
import { Mixed } from './Mixed'

/**
 * Mockup request form.
 *
 * Delivery: Formspree (https://formspree.io). The form ID comes from the
 * VITE_FORMSPREE_ID environment variable at build time. While it is missing,
 * the form says so honestly and offers to open the visitor's email app with
 * their answers ready to send. It never shows a success state it has not earned.
 *
 * Only three answers are required, all on one screen. The optional ones come after
 * the request has been sent, so nobody is lost while filling them in.
 *
 * Spam protection: a hidden honeypot field (Formspree's `_gotcha`) and a
 * minimum fill time, both checked before anything is sent.
 */
const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID ?? '').trim()
const ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : ''
const MIN_FILL_MS = 2500

if (!ENDPOINT && import.meta.env.DEV) {
  console.info('[Kerasma] Request form not connected: set VITE_FORMSPREE_ID in .env (see .env.example).')
}

type Fields = { business: string; location: string; contact: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-connected'
type Sent = { business: string; contact: string }

const EMPTY: Fields = { business: '', location: '', contact: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
/** A phone number in any usual spelling: +357 99 123456, (0033) 6.42..., 99-123456 */
const isPhone = (v: string) => /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 8

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.business.trim().length < 2) e.business = FORM.errors.business
  if (f.location.trim().length < 2) e.location = FORM.errors.location
  const c = f.contact.trim()
  if (!c) e.contact = FORM.errors.contactMissing
  else if (!EMAIL_RE.test(c) && !isPhone(c)) e.contact = FORM.errors.contactInvalid
  return e
}

/** `email` lets us answer straight from the inbox; a number travels under its own name. */
const contactField = (c: string) => (EMAIL_RE.test(c) ? 'email' : 'whatsapp')

function post(fields: Record<string, string>) {
  const data = new FormData()
  for (const [k, v] of Object.entries(fields)) if (v) data.append(k, v)
  return fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
}

const M = FORM.mail

function mailtoHref(f: Fields) {
  const body = [`${M.business}: ${f.business}`, `${M.location}: ${f.location}`, `${M.contact}: ${f.contact}`].join('\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${M.subject}: ${f.business || M.fallbackName}`)}&body=${encodeURIComponent(body)}`
}

function Field({
  id, label, error, valid, children,
}: { id: string; label: string; error?: string; valid?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-semibold text-navy">{label}</label>
      <div className="field-wrap relative mt-2">
        {children}
        <span className={`field-ok pointer-events-none absolute right-3.5 top-[17px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-navy text-cream ${valid ? 'is-on' : ''}`} aria-hidden="true">
          <Check size={13} strokeWidth={3} />
        </span>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[#9e3523]">
          <AlertCircle size={16} className="mt-[3px] shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}

/** Optional details, offered once the request has been delivered. Sent as a second message. */
function MoreDetails({ sent }: { sent: Sent }) {
  const id = useId()
  const [link, setLink] = useState('')
  const [special, setSpecial] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const doneRef = useRef<HTMLParagraphElement>(null)
  const empty = !link.trim() && !special.trim()

  useEffect(() => {
    if (state === 'done') doneRef.current?.focus()
  }, [state])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (empty || state === 'sending') return
    setState('sending')
    try {
      const res = await post({
        business: sent.business,
        [contactField(sent.contact)]: sent.contact,
        website_or_instagram: link.trim(),
        what_makes_it_special: special.trim(),
        _subject: `More details: ${sent.business}`,
      })
      setState(res.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p ref={doneRef} tabIndex={-1} role="status" className="mt-8 border-t border-navy/10 pt-7 text-[17px] font-semibold text-navy outline-none">
        {FORM.more.done}
      </p>
    )
  }
  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 border-t border-navy/10 pt-7">
      <h4 className="text-[21px] font-bold text-navy">{FORM.more.title}</h4>
      <div className="mt-5 space-y-5">
        <Field id={`${id}-link`} label={FORM.more.link}>
          <input id={`${id}-link`} className="field-input" type="text" inputMode="url" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder={FORM.more.linkPlaceholder} value={link} onChange={(e) => setLink(e.target.value)} />
        </Field>
        <Field id={`${id}-special`} label={FORM.more.special}>
          <textarea id={`${id}-special`} className="field-input" rows={3} placeholder={FORM.more.specialPlaceholder} value={special} onChange={(e) => setSpecial(e.target.value)} />
        </Field>
      </div>
      {state === 'error' && <p role="alert" className="mt-4 text-[14.5px] font-medium text-[#9e3523]">{FORM.more.error}</p>}
      <button type="submit" className="btn btn-ghost mt-6 text-navy disabled:opacity-45" disabled={empty || state === 'sending'}>
        {state === 'sending' ? FORM.more.sending : FORM.more.submit}
      </button>
    </form>
  )
}

export function RequestForm() {
  const ref = useReveal<HTMLDivElement>({ threshold: 0.08 })
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`
  const [f, setF] = useState<Fields>(EMPTY)
  const [tried, setTried] = useState(false)
  // Inline validation: a field shows its message once the visitor has left it (or tried to send).
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const all = validate(f)
  const errors: Errors = Object.fromEntries(
    Object.entries(all).filter(([k]) => tried || touched[k as keyof Fields]),
  )
  const blur = (k: keyof Fields) => () => setTouched((t) => ({ ...t, [k]: true }))
  const valid = (k: keyof Fields) => !!touched[k] && !all[k] && f[k].trim() !== ''
  /** Chosen in the "Try it" preview, if the visitor used it. Sent along, never asked. */
  const [type, setType] = useState('')
  const [sent, setSent] = useState<Sent | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [serverMsg, setServerMsg] = useState('')
  const startedAt = useRef(Date.now())
  const honey = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  // Prefill from the "Try it" mockup further up the page.
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ business?: string; type?: string }>).detail
      if (d.business) setF((cur) => ({ ...cur, business: d.business! }))
      if (d.type) setType(d.type)
    }
    window.addEventListener('kerasma:prefill', on)
    return () => window.removeEventListener('kerasma:prefill', on)
  }, [])

  useEffect(() => {
    if (status === 'success' || status === 'error' || status === 'not-connected') statusRef.current?.focus()
  }, [status])

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setF({ ...f, [k]: e.target.value })
  }
  const describedBy = (k: keyof Fields) => (errors[k] ? `${id(k)}-err` : undefined)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setTried(true)
    const errs = validate(f)
    const firstBad = (Object.keys(errs) as (keyof Fields)[])[0]
    if (firstBad) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstBad}"]`)
      el?.focus()
      return
    }
    // Spam checks: a filled honeypot or an instant submit is not a person.
    if (honey.current?.value) return
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setServerMsg(FORM.errors.tooFast)
      setStatus('error')
      return
    }
    if (!ENDPOINT) {
      setStatus('not-connected')
      return
    }
    setStatus('sending')
    setServerMsg('')
    try {
      const contact = f.contact.trim()
      const business = f.business.trim()
      const res = await post({
        business,
        location: f.location.trim(),
        [contactField(contact)]: contact,
        business_type: type,
        source: SOURCE,
        language: LANG === 'el' ? 'Greek (EL)' : 'English (EN)',
        _subject: `Free mockup request${LANG === 'el' ? ' [EL]' : ''}: ${business}`,
      })
      if (res.ok) {
        setSent({ business, contact })
        setStatus('success')
        setF(EMPTY)
        setTried(false)
        setTouched({})
      } else {
        const json = await res.json().catch(() => null)
        const msg = json?.errors?.map((x: { message: string }) => x.message).join(' ') ?? ''
        setServerMsg(msg)
        setStatus('error')
      }
    } catch {
      setServerMsg('')
      setStatus('error')
    }
  }

  return (
    <section id="request" className="relative bg-cream-2 py-20 sm:py-28 lg:py-32" aria-labelledby="request-title">
      <div ref={ref} className="rv mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-[max(24px,4.2vw)]">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
            <p className="eyebrow rv-i text-ink-2">{FORM.kicker}</p>
            <h2 id="request-title" className="rv-i mt-5 text-[clamp(38px,4.6vw,72px)] font-extrabold text-navy"><Mixed text={FORM.title} light={FORM.titleLight} /></h2>
            <p className="rv-i mt-6 text-[18px] text-ink-2" style={{ maxWidth: '40ch' }}>{FORM.lede}</p>
          </div>
        </div>

        <div className="rv-i lg:col-span-7">
          <div className="relative rounded-[28px] bg-cream p-6 shadow-[var(--shadow-soft)] sm:p-10">
            {status === 'success' && sent ? (
              <div>
                <div ref={statusRef} tabIndex={-1} role="status" className="scroll-mt-[calc(var(--nav-h)+48px)] outline-none">
                  <CheckCircle2 size={44} className="text-navy" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="mt-5 text-[clamp(26px,2.6vw,36px)] font-extrabold text-navy">{FORM.success.title}</h3>
                  <p className="mt-3 text-[17px] text-ink-2">{FORM.success.body}</p>
                </div>
                <MoreDetails sent={sent} />
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={!ENDPOINT ? id('notice') : undefined}>
                {!ENDPOINT && (
                  <p id={id('notice')} className="mb-8 flex items-start gap-3 rounded-2xl bg-powder/35 p-4 text-[14.5px] text-navy">
                    <Mail size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      <b>{FORM.notice.bold}</b> {FORM.notice.rest}
                    </span>
                  </p>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                  <Field id={id('business')} label={FORM.labels.business} error={errors.business} valid={valid('business')}>
                    <input id={id('business')} data-field="business" className="field-input" type="text" autoComplete="organization" enterKeyHint="next" placeholder={FORM.placeholders.business} value={f.business} onChange={set('business')} onBlur={blur('business')} aria-invalid={!!errors.business} aria-describedby={describedBy('business')} required />
                  </Field>
                  <Field id={id('location')} label={FORM.labels.location} error={errors.location} valid={valid('location')}>
                    <input id={id('location')} data-field="location" className="field-input" type="text" autoComplete="address-level2" enterKeyHint="next" placeholder={FORM.placeholders.location} value={f.location} onChange={set('location')} onBlur={blur('location')} aria-invalid={!!errors.location} aria-describedby={describedBy('location')} required />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id={id('contact')} label={FORM.labels.contact} error={errors.contact} valid={valid('contact')}>
                      <input id={id('contact')} data-field="contact" className="field-input" type="text" inputMode="email" autoComplete="email" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="send" placeholder={FORM.placeholders.contact} value={f.contact} onChange={set('contact')} onBlur={blur('contact')} aria-invalid={!!errors.contact} aria-describedby={describedBy('contact')} required />
                    </Field>
                  </div>
                </div>

                {/* Honeypot: invisible to people, tempting to bots. */}
                <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor={id('gotcha')}>{FORM.labels.honeypot}</label>
                  <input ref={honey} id={id('gotcha')} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>

                {status === 'not-connected' && (
                  <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 rounded-2xl border-[1.5px] border-navy/25 bg-cream-2 p-5 outline-none">
                    <p className="font-display text-[18px] font-bold text-navy">{FORM.notConnected.title}</p>
                    <p className="mt-1 text-[15px] text-ink-2">{FORM.notConnected.body}</p>
                    <a href={mailtoHref(f)} className="btn btn-primary btn-sm mt-4">
                      {FORM.notConnected.button} <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
                    </a>
                  </div>
                )}
                {status === 'error' && (
                  <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 rounded-2xl bg-[#f6e3dd] p-5 text-[#7d2a1c] outline-none">
                    <p className="font-display text-[18px] font-bold">{FORM.error.title}</p>
                    <p className="mt-1 text-[15px]">{serverMsg || FORM.error.body}</p>
                    <a href={mailtoHref(f)} className="text-link mt-3 inline-block font-semibold">{FORM.emailInstead(CONTACT_EMAIL)}</a>
                  </div>
                )}

                <div className="mt-7">
                  <button type="submit" className="btn btn-primary w-full" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden="true" /> {FORM.sending}
                      </>
                    ) : (
                      <>
                        {FORM.submit} <span className="arrow" aria-hidden="true">↗</span>
                      </>
                    )}
                  </button>
                  <p className="mt-4 flex items-start gap-2 text-[14.5px] text-ink-2">
                    <Lock size={15} className="mt-[3px] shrink-0" aria-hidden="true" />
                    <span>
                      {FORM.privacy}{' '}
                      <a href={`${ROOT}privacy.html`} className="text-link font-semibold text-navy">{FORM.privacyLink}</a>
                    </span>
                  </p>
                </div>
                {WHATSAPP_NUMBER && (
                  <p className="mt-6 border-t border-navy/10 pt-5 text-[15.5px] text-ink-2">
                    {FORM.whatsapp.lead}{' '}
                    <a href={whatsappUrl(FORM.whatsapp.text(f.business.trim(), f.location.trim()))} target="_blank" rel="noopener noreferrer" className="text-link font-semibold text-navy">
                      {FORM.whatsapp.link} <span aria-hidden="true">↗</span>
                    </a>
                  </p>
                )}
                <p className="sr-only" role="status" aria-live="polite">{status === 'sending' ? FORM.sending : ''}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
