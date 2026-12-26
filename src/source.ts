/**
 * Where the visitor came from, read from a marked link: kerasma.studio/?from=ad
 * (or ad-restaurants, instagram...). Kept in memory for this visit only and added to the
 * request email. No cookie, nothing stored. The mark leaves the address bar at once.
 */
function read() {
  const url = new URL(window.location.href)
  const raw = url.searchParams.get('from')
  if (raw === null) return ''
  url.searchParams.delete('from')
  window.history.replaceState(window.history.state, '', url)
  return /^[a-z0-9_-]{1,40}$/i.test(raw) ? raw.toLowerCase() : ''
}
export const FROM = read()

/** The line shown in the request email. `ad` and `ad-anything` are Meta ads. */
export const SOURCE = /^ad(-|$)/.test(FROM) ? `Meta ad${FROM.length > 3 ? ` (${FROM.slice(3)})` : ''}` : FROM
