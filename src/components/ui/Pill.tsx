
import type { JSX } from 'react'
// Source: .pill and its tones in docs/design-system/generators/shared/css.py.
import type { ReactNode } from 'react'

export type PillTone = 'positive' | 'negative' | 'warning' | 'info' | 'neutral' | 'brand'

const TONE: Record<PillTone, string> = {
  positive: 'pill-pos', negative: 'pill-neg', warning: 'pill-warn', info: 'pill-info', neutral: 'pill-neu', brand: 'pill-brand',
}

export const Pill = ({ tone = 'neutral', children }: { tone?: PillTone; children: ReactNode }): JSX.Element => (
  <span className={`pill ${TONE[tone]}`}>{children}</span>
)
