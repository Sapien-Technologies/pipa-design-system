
import type { JSX } from 'react'
// Source: .btn, .btn-primary, .btn-secondary, .btn-outline, .btn-sm in docs/design-system/generators/shared/css.py.
import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  small?: boolean
  block?: boolean
}

export const buttonClass = (variant: ButtonVariant = 'primary', small = false, block = false): string =>
  ['btn', `btn-${variant}`, small ? 'btn-sm' : '', block ? 'btn-block' : ''].filter(Boolean).join(' ')

export const Button = ({ variant = 'primary', small = false, block = false, className, type = 'button', ...rest }: ButtonProps): JSX.Element => (
  <button type={type} className={[buttonClass(variant, small, block), className].filter(Boolean).join(' ')} {...rest} />
)
