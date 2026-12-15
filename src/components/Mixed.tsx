/**
 * A title in two weights: the `light` part in Montserrat Light, the rest in the
 * usual ExtraBold. Gives the section titles some rhythm without a new typeface.
 */
export function Mixed({ text, light, block }: { text: string; light: string; block?: boolean }) {
  const i = text.indexOf(light)
  if (i === -1) return <>{text}</>
  const before = text.slice(0, i)
  const after = text.slice(i + light.length)
  return (
    <>
      {before}
      <span className={`t-light ${block ? 'block' : ''}`}>{light}</span>
      {after}
    </>
  )
}
