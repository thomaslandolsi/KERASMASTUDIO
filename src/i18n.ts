/**
 * Page language, read from <html lang>: index.html is English, el/index.html Greek.
 * Both pages share one bundle; content.ts picks the matching copy.
 */
export type Lang = 'en' | 'el'
export const LANG: Lang = typeof document !== 'undefined' && document.documentElement.lang.startsWith('el') ? 'el' : 'en'

/** Path from the current page to the site root (the Greek page lives one folder down). */
export const ROOT = LANG === 'el' ? '../' : './'

/** The same section on the other-language page. */
export const otherLangHref = (hash = '') => (LANG === 'el' ? `../${hash}` : `el/${hash}`)
