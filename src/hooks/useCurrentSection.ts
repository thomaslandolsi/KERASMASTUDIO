import { useEffect, useRef, useState } from 'react'

/** Sections with no menu entry of their own that should switch the highlight off. */
const NONE = ['request']

/**
 * Which menu entry the visitor is reading, as a position in `hrefs` (-1 for none).
 * After a click it goes straight to the target instead of stopping at every section on the way.
 */
export function useCurrentSection(hrefs: string[]) {
  const [current, setCurrent] = useState(0)
  const lock = useRef(0)
  const timer = useRef(0)
  const reread = useRef(() => {})
  const key = hrefs.join()

  useEffect(() => {
    const ids = key.split(',').map((h) => h.slice(1))
    const watched = [...ids, ...NONE]
    let raf = 0
    const read = () => {
      raf = 0
      if (Date.now() < lock.current) return
      const line = window.innerHeight * 0.4
      let best = ''
      let bestTop = -Infinity
      for (const id of watched) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line && top > bestTop) { best = id; bestTop = top }
      }
      setCurrent(ids.indexOf(best))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(read) }
    // The scroll started by a click has arrived (or the visitor interrupted it).
    const end = () => { lock.current = 0; on() }
    reread.current = end
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('scrollend', end)
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer.current)
      window.removeEventListener('scroll', on)
      window.removeEventListener('scrollend', end)
      window.removeEventListener('resize', on)
    }
  }, [key])

  const goTo = (i: number) => {
    lock.current = Date.now() + 2000
    // Browsers without `scrollend` pick up the real position here.
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => reread.current(), 2050)
    setCurrent(i)
  }
  return [current, goTo] as const
}
