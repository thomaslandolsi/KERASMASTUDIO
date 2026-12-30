import * as en from './content.en'
import * as el from './content.el'
import { LANG } from './i18n'

// One bundle, two languages: the page's <html lang> decides which copy is used.
const C: typeof en = LANG === 'el' ? el : en

export const {
  CONTACT_EMAIL, INSTAGRAM_URL, INSTAGRAM_HANDLE, WHATSAPP_NUMBER, WHATSAPP_DISPLAY, whatsappUrl, CTA, CTA_SECONDARY, UI, NAV, HERO, PROOF, BIG_IDEA, OFFER,
  WORK, ABOUT, FOUNDER, FEATURES, FAQ, FORM, FOOTER,
} = C
export type { ConceptId } from './content.en'
