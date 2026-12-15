import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Lock, Mail } from 'lucide-react'
import { CONTACT_EMAIL, FORM } from '../content'
import { useReveal } from '../hooks/useReveal'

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
  name: string
  business: string
  type: string
  location: string
  email: string
  website: string
  social: string
  unique: string
}
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-connected'

const EMPTY: Fields = { name: '', business: '', type: '', location: '', email: '', website: '', social: '', unique: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please tell us your name.'
  if (f.business.trim().length < 2) e.business = 'Please add the name of your business.'
  if (!f.type) e.type = 'Please choose the type of business.'
  if (f.location.trim().length < 2) e.location = 'Please tell us where your business is.'
  if (!f.email.trim()) e.email = 'Please add your email address so we can reply.'
  else if (!EMAIL_RE.test(f.email.trim())) e.email = 'This email address looks incomplete. Please check it.'
  if (f.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}/i.test(f.website.trim())) e.website = 'This link looks incomplete. Please check it, or leave it empty.'
  return e
}

function mailtoHref(f: Fields) {
  const body = [
    `Name: ${f.name}`,
    `Business: ${f.business}`,
    `Type: ${f.type}`,
    `Location: ${f.location}`,
    `Email: ${f.email}`,
    f.website && `Website: ${f.website}`,
    f.social && `Instagram / social: ${f.social}`,
    f.unique && `What makes us unique: ${f.unique}`,
  ]
    .filter(Boolean)
    .join('\n')
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Free mockup request: ${f.business || 'my business'}`)}&body=${encodeURIComponent(body)}`
}

function Field({
  id, label, optional, error, hint, children,
}: { id: string; label: string; optional?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[15px] font-semibold text-navy">
        {label}
        {optional && <span className="text-[13px] font-normal text-ink-2">Optional</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[13.5px] text-ink-2">{hint}</p>}
      <div className="mt-2">{children}</div>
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
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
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
    const next = { ...f, [k]: e.target.value }
    setF(next)
    if (tried) setErrors(validate(next))
  }
  const describedBy = (k: keyof Fields, hint = false) =>
    [hint ? `${id(k)}-hint` : '', errors[k] ? `${id(k)}-err` : ''].filter(Boolean).join(' ') || undefined

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setTried(true)
    const errs = validate(f)
    setErrors(errs)
    const firstBad = (Object.keys(errs) as (keyof Fields)[])[0]
    if (firstBad) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstBad}"]`)
      el?.focus()
      return
    }
    // Spam checks: a filled honeypot or an instant submit is not a person.
    if (honey.current?.value) return
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setServerMsg('That was very fast. Please wait a second and send it again.')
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
      data.append('name', f.name.trim())
      data.append('business', f.business.trim())
      data.append('business_type', f.type)
      data.append('location', f.location.trim())
      data.append('email', f.email.trim())
      if (f.website.trim()) data.append('website', f.website.trim())
      if (f.social.trim()) data.append('social', f.social.trim())
      if (f.unique.trim()) data.append('what_makes_it_unique', f.unique.trim())
      data.append('_subject', `Free mockup request: ${f.business.trim()}`)
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (res.ok) {
        setStatus('success')
        setF(EMPTY)
        setTried(false)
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
            <p className="eyebrow rv-i text-ink-2">Free mockup request</p>
            <h2 id="request-title" className="rv-i mt-5 text-[clamp(38px,4.6vw,72px)] font-extrabold text-navy">{FORM.title}</h2>
            <p className="rv-i mt-6 text-[18px] text-ink-2" style={{ maxWidth: '40ch' }}>{FORM.lede}</p>
            <ol className="rv-i mt-10 space-y-4 text-[16px] text-navy">
              {['You tell us about your place.', 'We design your homepage mockup.', 'You decide. No obligation.'].map((t, i) => (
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
                  Send another request
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={!ENDPOINT ? id('notice') : undefined}>
                {!ENDPOINT && (
                  <p id={id('notice')} className="mb-8 flex items-start gap-3 rounded-2xl bg-powder/35 p-4 text-[14.5px] text-navy">
                    <Mail size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      <b>Online requests are being set up.</b> You can fill this in now: when you press the button, your email app opens with everything ready to send to us.
                    </span>
                  </p>
                )}

                {tried && errCount > 0 && (
                  <p role="alert" className="mb-6 rounded-2xl bg-[#f6e3dd] p-4 text-[14.5px] font-medium text-[#7d2a1c]">
                    {errCount === 1 ? 'One field needs your attention.' : `${errCount} fields need your attention.`}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field id={id('name')} label="Your name" error={errors.name}>
                    <input id={id('name')} data-field="name" className="field-input" type="text" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={describedBy('name')} required />
                  </Field>
                  <Field id={id('business')} label="Business name" error={errors.business}>
                    <input id={id('business')} data-field="business" className="field-input" type="text" autoComplete="organization" value={f.business} onChange={set('business')} aria-invalid={!!errors.business} aria-describedby={describedBy('business')} required />
                  </Field>
                </div>

                <fieldset className="mt-6" aria-describedby={errors.type ? `${id('type')}-err` : undefined}>
                  <legend className="text-[15px] font-semibold text-navy">Business type</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FORM.types.map((t, i) => (
                      <label key={t} className="chip-radio relative">
                        <input
                          type="radio"
                          name="business_type"
                          value={t}
                          checked={f.type === t}
                          onChange={() => { const next = { ...f, type: t }; setF(next); if (tried) setErrors(validate(next)) }}
                          data-field={i === 0 ? 'type' : undefined}
                          aria-invalid={!!errors.type}
                          required
                        />
                        <span>{t}</span>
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
                  <Field id={id('location')} label="Business location" error={errors.location}>
                    <input id={id('location')} data-field="location" className="field-input" type="text" autoComplete="address-level2" placeholder="City or neighbourhood" value={f.location} onChange={set('location')} aria-invalid={!!errors.location} aria-describedby={describedBy('location')} required />
                  </Field>
                  <Field id={id('email')} label="Email address" error={errors.email}>
                    <input id={id('email')} data-field="email" className="field-input" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={describedBy('email')} required />
                  </Field>
                  <Field id={id('website')} label="Current website" optional error={errors.website}>
                    <input id={id('website')} data-field="website" className="field-input" type="url" inputMode="url" autoComplete="url" placeholder="yourplace.com" value={f.website} onChange={set('website')} aria-invalid={!!errors.website} aria-describedby={describedBy('website')} />
                  </Field>
                  <Field id={id('social')} label="Instagram or social media link" optional>
                    <input id={id('social')} data-field="social" className="field-input" type="text" placeholder="@yourplace" value={f.social} onChange={set('social')} />
                  </Field>
                </div>

                <div className="mt-6">
                  <Field id={id('unique')} label="What makes your business unique?" optional hint="Your atmosphere, your regulars, your signature dish. Anything helps.">
                    <textarea id={id('unique')} data-field="unique" className="field-input" rows={4} value={f.unique} onChange={set('unique')} aria-describedby={describedBy('unique', true)} />
                  </Field>
                </div>

                {/* Honeypot: invisible to people, tempting to bots. */}
                <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor={id('gotcha')}>Leave this field empty</label>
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
                    <a href={mailtoHref(f)} className="text-link mt-3 inline-block font-semibold">Email {CONTACT_EMAIL} instead</a>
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
                  <p className="flex items-start gap-2 text-[13.5px] text-ink-2 sm:max-w-[34ch]">
                    <Lock size={15} className="mt-[3px] shrink-0" aria-hidden="true" /> {FORM.privacy}
                  </p>
                </div>
                <p className="sr-only" role="status" aria-live="polite">{status === 'sending' ? FORM.sending : ''}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
