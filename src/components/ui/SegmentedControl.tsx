
import type { JSX } from 'react'
// Source: .seg in docs/design-system/generators/shared/css.py; the scope and theme controls in shell.py and
// web/settings.py.
export interface SegmentOption<V extends string> {
  value: V
  label: string
}

export interface SegmentedControlProps<V extends string> {
  /** Names the group for assistive technology. */
  label: string
  options: readonly SegmentOption<V>[]
  value: V
  onChange?: (value: V) => void
}

export const SegmentedControl = <V extends string>({ label, options, value, onChange }: SegmentedControlProps<V>): JSX.Element => (
  <span className="seg" role="group" aria-label={label}>
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        className={o.value === value ? 'on' : undefined}
        aria-pressed={o.value === value}
        onClick={() => onChange?.(o.value)}
      >
        {o.label}
      </button>
    ))}
  </span>
)
