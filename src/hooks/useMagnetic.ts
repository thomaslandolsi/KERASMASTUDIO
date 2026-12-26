import { useEffect, type RefObject } from 'react'

/** Reach around the button in px, how far it leans, and how much further its label goes. */
const REACH = 120
const LEAN = 0.3
/** Less up and down, so it never touches the text underneath. */
const LEAN_Y = 0.18
const LABEL = 0.16

/**
 * The button leans towards the mouse, its label a little more. Mouse only: nothing
 * happens on touch screens or with reduced motion. Uses `translate`, so the hover
 * `transform` of .btn still applies on top.
 */
export function useMagnetic(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const ok = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const label = el.querySelector<HTMLElement>('.btn-label')
    let x = 0
    let y = 0
    let raf = 0
    let ev: PointerEvent | null = null

    const set = (nx: number, ny: number, lx: number, ly: number, near: boolean) => {
      if (!near && !x && !y) return
      x = nx
      y = ny
      el.classList.toggle('near', near)
      el.style.translate = near ? `${nx}px ${ny}px` : ''
      if (label) label.style.translate = near ? `${lx}px ${ly}px` : ''
    }
    const release = () => set(0, 0, 0, 0, false)
    const frame = () => {
      raf = 0
      if (!ev || !ok.matches) return release()
      const r = el.getBoundingClientRect()
      // Measured from the resting place, so the lean never feeds itself.
      const dx = ev.clientX - (r.left - x + r.width / 2)
      const dy = ev.clientY - (r.top - y + r.height / 2)
      const k = 1 - Math.hypot(dx, dy) / (REACH + r.width / 2)
      // Let go as soon as the mouse is on another link or field: never lean over it.
      const over = (ev.target as Element | null)?.closest?.('a,button,input,textarea,label')
      if (k <= 0 || (over && over !== el)) return release()
      set(dx * LEAN * k, dy * LEAN_Y * k, dx * LABEL * k, dy * LABEL * 0.6 * k, true)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      ev = e
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const leave = () => { ev = null; release() }

    let on = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return
      on = e.isIntersecting
      if (on) window.addEventListener('pointermove', move, { passive: true })
      else { window.removeEventListener('pointermove', move); leave() }
    })
    io.observe(el)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [ref, enabled])
}
