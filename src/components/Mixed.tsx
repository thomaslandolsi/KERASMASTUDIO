import { Fragment } from 'react'

/** Turns each full stop into the logo's yellow dot, keeping the last word and its dot together. */
function dotify(text: string) {
  const parts = text.split(/(\S+)\.(?=\s|$)/g)
  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {p}
        <span className="kdot" />
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  )
}

/**
 * A title in two weights: the `light` part in Montserrat Light, the rest in the
 * usual ExtraBold. `dots` swaps full stops for the yellow dot. Works for any language.
 */
export function Mixed({ text, light, block, dots }: { text: string; light?: string; block?: boolean; dots?: boolean }) {
  const render = (t: string) => (dots ? dotify(t) : t)
  const i = light ? text.indexOf(light) : -1
  if (!light || i === -1) return <>{render(text)}</>
  return (
    <>
      {render(text.slice(0, i))}
      <span className={`t-light ${block ? 'block' : ''}`}>{render(light)}</span>
      {render(text.slice(i + light.length))}
    </>
  )
}
