'use client'

import type { JSX } from 'react'
// Source: docs/design-system/generators/web/settings.py theme_control(); lives on the Settings page only.
import { SegmentedControl } from '../components/ui/SegmentedControl.js'
import { useTheme, type ThemePreference } from './ThemeProvider.js'

const OPTIONS = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const satisfies readonly { value: ThemePreference; label: string }[]

/** The status line under the Theme label: what the page is showing and why. */
export const themeStatus = (preference: ThemePreference, resolved: 'light' | 'dark'): string => {
  const name = resolved === 'dark' ? 'Dark' : 'Light'
  return preference === 'system' ? `Following your device: ${name}` : name
}

export const ThemeControl = (): JSX.Element => {
  const { preference, setPreference } = useTheme()
  return <SegmentedControl label="Theme" options={OPTIONS} value={preference} onChange={setPreference} />
}

export const ThemeStatus = (): JSX.Element => {
  const { preference, resolved } = useTheme()
  return <span className="muted" aria-live="polite">{themeStatus(preference, resolved)}</span>
}
