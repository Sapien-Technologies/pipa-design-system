
import type { JSX } from 'react'
// Source: .iconbtn in docs/design-system/generators/shared/css.py.
import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: LucideIcon
  /** The accessible name; an icon-only control always carries one. */
  label: string
}

export const IconButton = ({ icon: Icon, label, className, type = 'button', ...rest }: IconButtonProps): JSX.Element => (
  <button type={type} className={className ? `iconbtn ${className}` : 'iconbtn'} aria-label={label} {...rest}>
    <Icon size={16} aria-hidden="true" />
  </button>
)
