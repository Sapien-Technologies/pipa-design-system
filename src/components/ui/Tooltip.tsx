
import type { JSX } from 'react'
// Source: the prototype's data-tip behaviour (generators/shared/css.py): the label shows on hover only for
// a fine pointer that can hover, and on keyboard focus; never on touch.
import type { ReactElement } from 'react'
import { cloneElement } from 'react'

export interface TooltipProps {
  label: string
  children: ReactElement<{ 'data-tip'?: string }>
}

/** Adds the data-tip the shell styles to its one child, which must be focusable. */
export const Tooltip = ({ label, children }: TooltipProps): JSX.Element => cloneElement(children, { 'data-tip': label })
