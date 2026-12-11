
import type { JSX } from 'react'
// Source: .empty in docs/design-system/generators/shared/css.py.
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export interface EmptyStateProps {
  icon: LucideIcon
  title: string
  children?: ReactNode
  actions?: ReactNode
}

export const EmptyState = ({ icon: Icon, title, children, actions }: EmptyStateProps): JSX.Element => (
  <div className="empty">
    <Icon size={28} aria-hidden="true" className="ic" />
    <h3>{title}</h3>
    {children ? <p>{children}</p> : null}
    {actions}
  </div>
)
