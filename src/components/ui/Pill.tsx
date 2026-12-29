import type { JSX } from 'react'
// Source: .pill and its tones in docs/design-system/generators/shared/css.py; fills, sizes and the dot from
// docs/design-system/generators/web/status_colors.py.
import type { ReactNode } from 'react'

export type PillTone = 'positive' | 'negative' | 'warning' | 'info' | 'neutral' | 'brand'
export type PillFill = 'soft' | 'solid'
export type PillSize = 'sm' | 'md'

const TONE: Record<PillTone, string> = {
  positive: 'pill-pos', negative: 'pill-neg', warning: 'pill-warn', info: 'pill-info', neutral: 'pill-neu', brand: 'pill-brand',
}

export interface PillProps {
  tone?: PillTone
  fill?: PillFill
  size?: PillSize
  /** A decorative dot before the label. The label carries the meaning, so the dot is hidden from screen readers. */
  dot?: boolean
  children: ReactNode
}

export const Pill = ({ tone = 'neutral', fill = 'soft', size = 'md', dot = false, children }: PillProps): JSX.Element => (
  <span className={`pill ${TONE[tone]}${fill === 'solid' ? ' pill-solid' : ''}${size === 'sm' ? ' pill-sm' : ''}`}>
    {dot && <span className="pill-dot" aria-hidden="true" />}
    {children}
  </span>
)
