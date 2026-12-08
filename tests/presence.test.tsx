import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MOTION_LEAVE_MS } from '../src/shared/constants/motion.js'
import { usePresence } from '../src/lib/hooks/usePresence.js'

const reduceMotion = (on: boolean) => vi.stubGlobal('matchMedia', (query: string) => ({ matches: on && query.includes('reduce'), addEventListener: () => undefined, removeEventListener: () => undefined }))

beforeEach(() => { vi.useFakeTimers(); reduceMotion(false) })
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })

describe('usePresence', () => {
  it('shows what is open and is not closing', () => {
    const { result } = renderHook(({ value }) => usePresence(value), { initialProps: { value: 'a' as string | undefined } })
    expect(result.current).toEqual({ value: 'a', closing: false })
  })

  it('keeps the last value for the leave, then lets it go', () => {
    const { result, rerender } = renderHook(({ value }) => usePresence(value), { initialProps: { value: 'a' as string | undefined } })
    rerender({ value: undefined })
    expect(result.current).toEqual({ value: 'a', closing: true })
    act(() => { vi.advanceTimersByTime(MOTION_LEAVE_MS - 1) })
    expect(result.current.closing).toBe(true)
    act(() => { vi.advanceTimersByTime(1) })
    expect(result.current).toEqual({ value: undefined, closing: false })
  })

  it('shows a new value at once when reopened during a leave, and does not drop it later', () => {
    const { result, rerender } = renderHook(({ value }) => usePresence(value), { initialProps: { value: 'a' as string | undefined } })
    rerender({ value: undefined })
    rerender({ value: 'b' })
    expect(result.current).toEqual({ value: 'b', closing: false })
    act(() => { vi.advanceTimersByTime(MOTION_LEAVE_MS * 2) })
    expect(result.current).toEqual({ value: 'b', closing: false })
  })

  it('has no leave under reduced motion: closed is gone at once', () => {
    reduceMotion(true)
    const { result, rerender } = renderHook(({ value }) => usePresence(value), { initialProps: { value: 'a' as string | undefined } })
    rerender({ value: undefined })
    expect(result.current).toEqual({ value: undefined, closing: false })
  })

  it('starts closed with nothing to show', () => {
    const { result } = renderHook(() => usePresence<string>(undefined))
    expect(result.current).toEqual({ value: undefined, closing: false })
  })
})
