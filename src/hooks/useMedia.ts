import { useEffect, useState } from 'react'

/** The five static-hero gates from the 10K standard. One list, used everywhere. */
export const STATIC_HERO_GATES = [
  '(max-width: 720px)',
  '(orientation: portrait) and (max-width: 1024px)',
  '(orientation: portrait) and (pointer: coarse)',
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  '(prefers-reduced-motion: reduce)',
]

const anyGate = () => STATIC_HERO_GATES.some((q) => window.matchMedia(q).matches)

/** True when the visitor should get the composed static hero. Decided live, never once. */
export function useStaticHero() {
  const [isStatic, setStatic] = useState(anyGate)
  useEffect(() => {
    const mqls = STATIC_HERO_GATES.map((q) => window.matchMedia(q))
    const apply = () => setStatic(anyGate())
    mqls.forEach((m) => m.addEventListener('change', apply))
    apply()
    return () => mqls.forEach((m) => m.removeEventListener('change', apply))
  }, [])
  return isStatic
}

export function useReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)'
  const [rm, setRm] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setRm(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return rm
}

/** Pauses every CSS animation while the tab is hidden. */
export function usePauseWhenHidden() {
  useEffect(() => {
    const on = () => document.body.classList.toggle('paused', document.hidden)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
}
