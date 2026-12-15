import { useEffect, useRef } from 'react'

/**
 * Adds `.in` when the element enters the viewport (entrance choreography),
 * then `.done` once the stagger has played so hover transitions never lag.
 * Also toggles `.onscreen` so whisper-level loops only run while visible.
 */
export function useReveal<T extends HTMLElement>(opts: { threshold?: number; rootMargin?: string } = {}) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let doneTimer: number | undefined
    const reveal = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in')
          doneTimer = window.setTimeout(() => el.classList.add('done'), 1600)
          reveal.disconnect()
        }
      },
      { threshold: opts.threshold ?? 0.18, rootMargin: opts.rootMargin ?? '0px 0px -8% 0px' },
    )
    const live = new IntersectionObserver(([e]) => el.classList.toggle('onscreen', e.isIntersecting))
    reveal.observe(el)
    live.observe(el)
    return () => {
      reveal.disconnect()
      live.disconnect()
      window.clearTimeout(doneTimer)
    }
  }, [opts.threshold, opts.rootMargin])
  return ref
}
