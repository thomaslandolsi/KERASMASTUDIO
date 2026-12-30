import { CONTACT_EMAIL, CTA, FOOTER, FORM, INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV, WHATSAPP_NUMBER, WHATSAPP_DISPLAY, whatsappUrl } from '../content'
import { ROOT } from '../i18n'
import { Logo, Slogan } from './Logo'
import { Circle } from './Shapes'

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-navy text-cream">
      <Circle className="pointer-events-none absolute -right-28 -top-28 w-[220px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 sm:pt-20 lg:px-[max(24px,4.2vw)]">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="cream" className="text-[clamp(44px,5vw,64px)]" />
            <p className="mt-6 font-display text-[24px] font-extrabold tracking-[-0.04em] text-powder">
              <Slogan />
            </p>
            <p className="mt-5 text-[16px] text-powder-2" style={{ maxWidth: '40ch' }}>{FOOTER.description}</p>
          </div>
          <nav aria-label={FOOTER.navAria} className="lg:col-span-3 lg:col-start-7">
            <p className="eyebrow text-powder">{FOOTER.explore}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 sm:block sm:space-y-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-link tap text-[16px] text-cream">{n.label}</a>
                </li>
              ))}
              <li className="col-span-2">
                <a href="#request" className="text-link tap text-[16px] font-semibold text-butter">{CTA} ↗</a>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="eyebrow text-powder">{FOOTER.contact}</p>
            <ul className="mt-5 space-y-2 text-[16px]">
              <li><a href={`mailto:${CONTACT_EMAIL}`} className="text-link tap text-cream">{CONTACT_EMAIL}</a></li>
              {WHATSAPP_NUMBER && (
                <li>
                  <a href={whatsappUrl(FORM.whatsapp.text('', ''))} target="_blank" rel="noopener noreferrer" className="text-link tap whitespace-nowrap text-cream">
                    {`${FOOTER.whatsapp} ${WHATSAPP_DISPLAY}`}
                  </a>
                </li>
              )}
              {INSTAGRAM_URL && <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-link tap text-cream">Instagram {INSTAGRAM_HANDLE}</a></li>}
              <li className="text-powder-2">{FOOTER.based}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t sm:mt-16 border-cream/15 pt-6 text-[13.5px] text-powder-2 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Kerasma Studio. {FOOTER.rights}{' '}
            <a href={`${ROOT}privacy.html`} className="text-link tap ml-2 text-cream">{FOOTER.privacy}</a>
          </p>
          <p style={{ maxWidth: '70ch' }}>{FOOTER.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
