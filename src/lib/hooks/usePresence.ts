'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

import { MOTION_LEAVE_MS } from '../../shared/constants/motion.js'

const QUERY = '(prefers-reduced-motion: reduce)'
const subscribe = (notify: () => void) => {
  const mq = window.matchMedia?.(QUERY)
  mq?.addEventListener('change', notify)
  return () => mq?.removeEventListener('change', notify)
}
const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia?.(QUERY).matches ?? false, () => false)

export interface Presence<T> { value: T | undefined; closing: boolean }

/**
 * Keeps an overlay on the page for its leave animation. Pass what the overlay shows, or undefined when it
 * is closed: `value` stays the last thing shown while `closing` is true, then becomes undefined. Under
 * reduced motion there is no leave and it is gone at once. Reopening during a leave shows the new value.
 * It only holds the value: the overlay sets its own `data-state`, `inert` and focus from `closing`.
 * The value must keep its identity between renders (state, a query result, a constant); an object built
 * inline on every render would be adopted on every render.
 */
export const usePresence = <T,>(value: T | undefined): Presence<T> => {
  const [held, setHeld] = useState(value)
  const reduced = useReducedMotion()
  // Adopt what is now shown during render, so the first frame of a reopen already has it.
  if (value !== undefined && value !== held) setHeld(value)
  useEffect(() => {
    if (value !== undefined || held === undefined) return
    if (reduced) { setHeld(undefined); return }
    const timer = setTimeout(() => setHeld(undefined), MOTION_LEAVE_MS)
    return () => clearTimeout(timer)
  }, [value, held, reduced])
  const shown = value ?? (reduced ? undefined : held)
  return { value: shown, closing: value === undefined && shown !== undefined }
}
