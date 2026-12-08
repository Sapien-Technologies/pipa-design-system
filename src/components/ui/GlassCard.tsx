
import type { JSX } from 'react'
// Source: .card in docs/design-system/generators/shared/css.py.
import type { HTMLAttributes } from 'react'

export type GlassCardProps = HTMLAttributes<HTMLElement> & { as?: 'div' | 'section' | 'main' | 'article' }

export const GlassCard = ({ as: Tag = 'div', className, ...rest }: GlassCardProps): JSX.Element => (
  <Tag className={className ? `card ${className}` : 'card'} {...rest} />
)
