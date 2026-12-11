import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { THEME_STORAGE_KEY, themeInitScript } from '../src/shared/utils/theme-script.js'
import { ThemeProvider, useTheme } from '../src/contexts/ThemeProvider.js'
import { ThemeControl, ThemeStatus, themeStatus } from '../src/contexts/ThemeControl.js'

let dark = false
const listeners = new Set<() => void>()

beforeEach(() => {
  dark = false
  window.localStorage.clear()
  vi.stubGlobal('matchMedia', (q: string) => ({
    get matches() { return q.includes('dark') ? dark : false },
    addEventListener: (_: string, l: () => void) => listeners.add(l),
    removeEventListener: (_: string, l: () => void) => listeners.delete(l),
  }))
})
afterEach(() => { cleanup(); vi.unstubAllGlobals(); listeners.clear(); delete document.documentElement.dataset['theme'] })

const run = () => new Function(themeInitScript)()
const tree = () => render(<ThemeProvider><ThemeControl /><ThemeStatus /></ThemeProvider>)

describe('the no-flash script', () => {
  it('applies a stored light or dark, and follows the OS for system or nothing stored', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark'); run()
    expect(document.documentElement.dataset['theme']).toBe('dark')
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light'); dark = true; run()
    expect(document.documentElement.dataset['theme']).toBe('light')
    window.localStorage.setItem(THEME_STORAGE_KEY, 'system'); run()
    expect(document.documentElement.dataset['theme']).toBe('dark')
    window.localStorage.removeItem(THEME_STORAGE_KEY); dark = false; run()
    expect(document.documentElement.dataset['theme']).toBe('light')
  })

  it('never throws when storage is blocked, and falls back to the OS', () => {
    dark = true
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    expect(run).not.toThrow()
    expect(document.documentElement.dataset['theme']).toBe('dark')
    spy.mockRestore()
  })

  it('is a constant with no interpolation left in it', () => {
    expect(themeInitScript).toContain(JSON.stringify(THEME_STORAGE_KEY))
    expect(themeInitScript).not.toContain('${')
  })
})

describe('ThemeProvider and ThemeControl', () => {
  it('reads the stored preference after mount and persists a choice', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    tree()
    expect(screen.getByRole('button', { name: 'Dark' }).getAttribute('aria-pressed')).toBe('true')
    expect(document.documentElement.dataset['theme']).toBe('dark')
    fireEvent.click(screen.getByRole('button', { name: 'Light' }))
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(document.documentElement.dataset['theme']).toBe('light')
    expect(screen.getByText('Light', { selector: '.muted' })).toBeTruthy()
  })

  it('never writes light over a dark page while the stored preference is still being read', async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    run()
    const seen: string[] = []
    // Each record's oldValue is the value a later write replaced, so a transient light shows up here.
    const observer = new MutationObserver((records) => { for (const r of records) seen.push(r.oldValue ?? '') })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'], attributeOldValue: true })
    tree()
    await act(async () => { await Promise.resolve() })
    for (const r of observer.takeRecords()) seen.push(r.oldValue ?? '')
    observer.disconnect()
    expect(seen).not.toContain('light')
    expect(document.documentElement.dataset['theme']).toBe('dark')
  })

  it('names the group Theme and follows a live OS change while on System', () => {
    tree()
    expect(screen.getByRole('group', { name: 'Theme' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'System' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText('Following your device: Light')).toBeTruthy()
    act(() => { dark = true; listeners.forEach((l) => l()) })
    expect(document.documentElement.dataset['theme']).toBe('dark')
    expect(screen.getByText('Following your device: Dark')).toBeTruthy()
  })

  it('treats an unknown stored value as System and survives blocked storage', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, '"dark"')
    tree()
    expect(screen.getByRole('button', { name: 'System' }).getAttribute('aria-pressed')).toBe('true')
    cleanup()
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    tree()
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'Dark' }))).not.toThrow()
    expect(document.documentElement.dataset['theme']).toBe('dark')
    get.mockRestore(); set.mockRestore()
  })

  it('follows a change made in another tab', () => {
    tree()
    act(() => {
      window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
      window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY }))
    })
    expect(screen.getByRole('button', { name: 'Dark' }).getAttribute('aria-pressed')).toBe('true')
  })

  it('useTheme throws outside the provider', () => {
    const Bare = () => { useTheme(); return null }
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Bare />)).toThrow('useTheme must be used inside ThemeProvider')
  })

  it('says what the page shows', () => {
    expect(themeStatus('system', 'dark')).toBe('Following your device: Dark')
    expect(themeStatus('light', 'light')).toBe('Light')
  })

  it('reads and writes only its configured key, including other-tab clear events', () => {
    window.localStorage.setItem('example-theme', 'dark')
    render(<ThemeProvider storageKey="example-theme"><ThemeControl /><ThemeStatus /></ThemeProvider>)
    expect(document.documentElement.dataset.theme).toBe('dark')
    fireEvent.click(screen.getByRole('button', { name: 'Light' }))
    expect(localStorage.getItem('example-theme')).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
    act(() => { localStorage.clear(); window.dispatchEvent(new StorageEvent('storage', { key: null })) })
    expect(screen.getByRole('button', { name: 'System' }).getAttribute('aria-pressed')).toBe('true')
  })
})
