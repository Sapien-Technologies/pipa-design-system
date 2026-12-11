
import type { JSX } from 'react'
// Source: .talkbtn and the idle .orb in docs/design-system/generators/shared/chat.py.
import type { ButtonHTMLAttributes } from 'react'

export interface OrbButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label' | 'title'> {
  label: string
}

/** Asking the product: the orb alone, named for screen readers and in its tooltip, never with words beside it (the first consumer's KB decision 0099). */
export const OrbButton = ({ label, className, type = 'button', ...rest }: OrbButtonProps): JSX.Element => (
  <button type={type} className={className ? `talkbtn ${className}` : 'talkbtn'} aria-label={label} title={label} {...rest}>
    <span className="orb" aria-hidden="true" />
  </button>
)
