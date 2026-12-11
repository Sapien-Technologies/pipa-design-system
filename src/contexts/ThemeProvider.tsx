'use client'

import type { JSX } from 'react'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type Dispatch, type SetStateAction, type ReactNode } from 'react'
import { THEME_STORAGE_KEY } from '../shared/utils/theme-script.js'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

interface ThemeContextValue {
  preference: ThemePreference
  resolved: ResolvedTheme
  setPreference: (preference: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const QUERY = '(prefers-color-scheme: dark)'

const isPreference = (v: unknown): v is ThemePreference => v === 'light' || v === 'dark' || v === 'system'

// Storage can throw (privacy modes, blocked third-party storage); a preference that cannot be read is system.
const readPreference = (storageKey: string): ThemePreference => {
  try {
    const v = window.localStorage.getItem(storageKey)
    return isPreference(v) ? v : 'system'
  } catch {
    return 'system'
  }
}

const writePreference = (storageKey: string, p: ThemePreference): void => {
  try {
    window.localStorage.setItem(storageKey, p)
  } catch {
    // The choice still applies for this page; it just will not survive a reload.
  }
}

const systemTheme = (): ResolvedTheme => (window.matchMedia?.(QUERY).matches ? 'dark' : 'light')

export interface ThemeProviderProps {
  children: ReactNode
  storageKey?: string
}

const useThemeListeners = (storageKey: string, setPref: Dispatch<SetStateAction<ThemePreference>>,
  setSystem: Dispatch<SetStateAction<ResolvedTheme>>, setReady: Dispatch<SetStateAction<boolean>>): void => {
  useEffect(() => {
    setPref(readPreference(storageKey))
    setSystem(systemTheme())
    setReady(true)
    const mq = window.matchMedia?.(QUERY)
    const onSystem = () => setSystem(systemTheme())
    const onStorage = (e: StorageEvent) => { if (e.key === storageKey || e.key === null) setPref(readPreference(storageKey)) }
    mq?.addEventListener('change', onSystem)
    window.addEventListener('storage', onStorage)
    return () => { mq?.removeEventListener('change', onSystem); window.removeEventListener('storage', onStorage) }
  }, [storageKey])
}

const useThemeState = (storageKey: string): ThemeContextValue => {
  // Preserve the script's first-paint result until stored preference is read.
  const [preference, setPref] = useState<ThemePreference>('system')
  const [system, setSystem] = useState<ResolvedTheme>('light')
  const [ready, setReady] = useState(false)
  useThemeListeners(storageKey, setPref, setSystem, setReady)
  const resolved: ResolvedTheme = preference === 'system' ? system : preference
  useEffect(() => { if (ready) document.documentElement.dataset['theme'] = resolved }, [ready, resolved])
  const setPreference = useCallback((p: ThemePreference): void => { setPref(p); writePreference(storageKey, p) }, [storageKey])
  return useMemo(() => ({ preference, resolved, setPreference }), [preference, resolved, setPreference])
}

export const ThemeProvider = ({ children, storageKey = THEME_STORAGE_KEY }: ThemeProviderProps): JSX.Element => (
  <ThemeContext.Provider value={useThemeState(storageKey)}>{children}</ThemeContext.Provider>
)

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
