import { useLayoutEffect, useRef } from 'react'

/**
 * The pill behind a row of tabs. It stretches as it moves: the front edge leaves at once,
 * the back edge catches up. Put it first inside a `relative` row whose tabs carry `data-tab`.
 * `active` is the tab's position, or -1 for none.
 */
export function SlidingPill({ active, className = '' }: { active: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(-1)

  useLayoutEffect(() => {
    const pill = ref.current
    const row = pill?.parentElement
    if (!pill || !row) return
    const tabs = [...row.querySelectorAll<HTMLElement>('[data-tab]')]
    const place = (dir: number) => {
      const t = tabs[active]
      if (!t || !t.offsetWidth) return
      const fast = '.28s var(--ease-out-soft)'
      const slow = '.55s var(--ease-in-out-soft)'
      const edges = dir ? `left ${dir > 0 ? slow : fast}, right ${dir > 0 ? fast : slow}, ` : ''
      pill.style.transition = `${edges}opacity .25s`
      pill.style.left = `${t.offsetLeft}px`
      pill.style.right = `${row.clientWidth - t.offsetLeft - t.offsetWidth}px`
    }
    // First appearance: no slide, just fade in where it belongs.
    place(prev.current < 0 || active < 0 ? 0 : active - prev.current)
    pill.style.opacity = active < 0 ? '0' : '1'
    prev.current = active

    // Fonts loading or a resize move the tabs: follow without animating.
    let w = row.clientWidth
    const ro = new ResizeObserver(() => {
      if (row.clientWidth === w) return
      w = row.clientWidth
      place(0)
    })
    ro.observe(row)
    return () => ro.disconnect()
  }, [active])

  return <span ref={ref} aria-hidden="true" className={`pointer-events-none absolute rounded-full ${className}`} style={{ opacity: 0 }} />
}
