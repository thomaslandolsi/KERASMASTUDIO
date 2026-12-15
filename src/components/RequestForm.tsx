import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Loader2, Lock, Mail } from 'lucide-react'
import { CONTACT_EMAIL, FORM, whatsappUrl } from '../content'
import { LANG, ROOT } from '../i18n'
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
 * Spam protection: a hidden honeypot field (Formspree's `_gotcha`) and a
 * minimum fill time, both checked before anything is sent.
 */
const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID ?? '').trim()
const ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : ''
const MIN_FILL_MS = 2500

if (!ENDPOINT && import.meta.env.DEV) {
  console.info('[Kerasma] Request form not connected: set VITE_FORMSPREE_ID in .env (see .env.example).')
}

type Fields = {
  business: string
  type: string
  location: string
  email: string
  link: string
  unique: string
}
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-connected'

const EMPTY: Fields = { business: '', type: '', location: '', email: '', link: '', unique: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.business.trim().length < 2) e.business = FORM.errors.business
  if (!f.type) e.type = FORM.errors.type
  if (f.location.trim().length < 2) e.location = FORM.errors.location
  if (!f.email.trim()) e.email = FORM.errors.emailMissing
  else if (!EMAIL_RE.test(f.email.trim())) e.email = FORM.errors.emailInvalid
  const link = f.link.trim()
  if (link && !/^@[\w.]{2,}$/.test(link) && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(link)) e.link = FORM.errors.link
  return e
}

const M = FORM.mail
const typeLabel = (v: string) => FORM.types.find((t) => t.value === v)?.label ?? v

function mailtoHref(f: Fields) {
  const body = [
    `${M.business}: ${f.business}`,
    `${M.type}: ${typeLabel(f.type)}`,
    `${M.location}: ${f.location}`,
    `${M.email}: ${f.email}`,
    f.link && `${M.link}: ${f.link}`,
    f.unique && `${M.unique}: ${f.unique}`,
  ]
    .filter(Boolean)
    .join('\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${M.subject}: ${f.business || M.fallbackName}`)}&body=${encodeURIComponent(body)}`
}

function Field({
  id, label, optional, error, hint, valid, children,
}: { id: string; label: string; optional?: boolean; error?: string; hint?: string; valid?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[15px] font-semibold text-navy">
        {label}
        {optional && <span className="text-[13px] font-normal text-ink-2">{FORM.labels.optional}</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[14.5px] text-ink-2">{hint}</p>}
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
      setF((cur) => ({ ...cur, business: d.business ?? cur.business, type: d.type ?? cur.type }))
    }
    window.addEventListener('kerasma:prefill', on)
    return () => window.removeEventListener('kerasma:prefill', on)
  }, [])

  useEffect(() => {
    if (status === 'success' || status === 'error' || status === 'not-connected') statusRef.current?.focus()
  }, [status])

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF({ ...f, [k]: e.target.value })
  }
  const describedBy = (k: keyof Fields, hint = false) =>
    [hint ? `${id(k)}-hint` : '', errors[k] ? `${id(k)}-err` : ''].filter(Boolean).join(' ') || undefined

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
      const data = new FormData()
      data.append('business', f.business.trim())
      data.append('business_type', f.type)
      data.append('location', f.location.trim())
      data.append('email', f.email.trim())
      if (f.link.trim()) data.append('website_or_instagram', f.link.trim())
      if (f.unique.trim()) data.append('what_makes_it_special', f.unique.trim())
      data.append('language', LANG === 'el' ? 'Greek (EL)' : 'English (EN)')
      data.append('_subject', `Free mockup request${LANG === 'el' ? ' [EL]' : ''}: ${f.business.trim()}`)
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (res.ok) {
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

  const errCount = Object.keys(errors).length

  return (
    <section id="request" className="relative bg-cream-2 py-24 sm:py-32 lg:py-40" aria-labelledby="request-title">
      <div ref={ref} className="rv mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-[max(24px,4.2vw)]">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
            <p className="eyebrow rv-i text-ink-2">{FORM.kicker}</p>
            <h2 id="request-title" className="rv-i mt-5 text-[clamp(38px,4.6vw,72px)] font-extrabold text-navy"><Mixed text={FORM.title} light={FORM.titleLight} /></h2>
            <p className="rv-i mt-6 text-[18px] text-ink-2" style={{ maxWidth: '40ch' }}>{FORM.lede}</p>
            <ol className="rv-i mt-10 space-y-4 text-[16px] text-navy">
              {FORM.steps.map((t, i) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-display text-[13px] font-bold text-cream">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="rv-i lg:col-span-7">
          <div className="relative rounded-[28px] bg-cream p-6 shadow-[var(--shadow-soft)] sm:p-10">
            {status === 'success' ? (
              <div ref={statusRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
                <CheckCircle2 size={52} className="mx-auto text-navy" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="mt-6 text-[clamp(26px,2.6vw,36px)] font-extrabold text-navy">{FORM.success.title}</h3>
                <p className="mx-auto mt-4 text-[17px] text-ink-2" style={{ maxWidth: '40ch' }}>{FORM.success.body}</p>
                <button type="button" onClick={() => { setStatus('idle'); startedAt.current = Date.now() }} className="btn btn-ghost btn-sm mt-8 text-navy">
                  {FORM.sendAnother}
                </button>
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

                {tried && errCount > 0 && (
                  <p role="alert" className="mb-6 rounded-2xl bg-[#f6e3dd] p-4 text-[14.5px] font-medium text-[#7d2a1c]">
                    {FORM.errors.count(errCount)}
                  </p>
                )}

                <Field id={id('business')} label={FORM.labels.business} error={errors.business} valid={valid('business')}>
                  <input id={id('business')} data-field="business" className="field-input" type="text" autoComplete="organization" placeholder={FORM.placeholders.business} value={f.business} onChange={set('business')} onBlur={blur('business')} aria-invalid={!!errors.business} aria-describedby={describedBy('business')} required />
                </Field>

                <fieldset className="mt-6" aria-describedby={errors.type ? `${id('type')}-err` : undefined}>
                  <legend className="text-[15px] font-semibold text-navy">{FORM.labels.type}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FORM.types.map((t, i) => (
                      <label key={t.value} className="chip-radio relative">
                        <input
                          type="radio"
                          name="business_type"
                          value={t.value}
                          checked={f.type === t.value}
                          onChange={() => { setF({ ...f, type: t.value }); setTouched((x) => ({ ...x, type: true })) }}
                          data-field={i === 0 ? 'type' : undefined}
                          aria-invalid={!!errors.type}
                          required
                        />
                        <span>{t.label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.type && (
                    <p id={`${id('type')}-err`} className="mt-2 flex items-start gap-1.5 text-[14px] font-medium text-[#9e3523]">
                      <AlertCircle size={16} className="mt-[3px] shrink-0" aria-hidden="true" /> {errors.type}
                    </p>
                  )}
                </fieldset>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field id={id('location')} label={FORM.labels.location} error={errors.location} valid={valid('location')}>
                    <input id={id('location')} data-field="location" className="field-input" type="text" autoComplete="address-level2" placeholder={FORM.placeholders.location} value={f.location} onChange={set('location')} onBlur={blur('location')} aria-invalid={!!errors.location} aria-describedby={describedBy('location')} required />
                  </Field>
                  <Field id={id('email')} label={FORM.labels.email} error={errors.email} valid={valid('email')}>
                    <input id={id('email')} data-field="email" className="field-input" type="email" inputMode="email" autoComplete="email" placeholder={FORM.placeholders.email} value={f.email} onChange={set('email')} onBlur={blur('email')} aria-invalid={!!errors.email} aria-describedby={describedBy('email')} required />
                  </Field>
                </div>

                <div className="mt-6">
                  <Field id={id('link')} label={FORM.labels.link} optional error={errors.link} valid={valid('link')}>
                    <input id={id('link')} data-field="link" className="field-input" type="text" inputMode="url" autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder={FORM.placeholders.link} value={f.link} onChange={set('link')} onBlur={blur('link')} aria-invalid={!!errors.link} aria-describedby={describedBy('link')} />
                  </Field>
                </div>

                <div className="mt-6">
                  <Field id={id('unique')} label={FORM.labels.unique} optional hint={FORM.labels.uniqueHint}>
                    <textarea id={id('unique')} data-field="unique" className="field-input" rows={4} value={f.unique} onChange={set('unique')} aria-describedby={describedBy('unique', true)} />
                  </Field>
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

                <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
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
                  <p className="flex items-start gap-2 text-[14.5px] text-ink-2 sm:max-w-[34ch]">
                    <Lock size={15} className="mt-[3px] shrink-0" aria-hidden="true" />
                    <span>
                      {FORM.privacy}{' '}
                      <a href={`${ROOT}privacy.html`} className="text-link font-semibold text-navy">{FORM.privacyLink}</a>
                    </span>
                  </p>
                </div>
                <p className="mt-6 border-t border-navy/10 pt-5 text-[15.5px] text-ink-2">
                  {FORM.whatsapp.lead}{' '}
                  <a href={whatsappUrl(FORM.whatsapp.text)} target="_blank" rel="noopener noreferrer" className="text-link font-semibold text-navy">
                    {FORM.whatsapp.link} <span aria-hidden="true">↗</span>
                  </a>
                </p>
                <p className="sr-only" role="status" aria-live="polite">{status === 'sending' ? FORM.sending : ''}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
