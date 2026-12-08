
import type { JSX } from 'react'
// Source: docs/design-system/generators/shared/shell.py topbar(); styles .topbar in shell.css.
import type { ReactNode } from 'react'

export interface TopBarProps {
  title?: ReactNode
  /** Right-aligned controls. */
  children?: ReactNode
}

export const TopBar = ({ title, children }: TopBarProps): JSX.Element => (
  <header className="topbar">
    {title ? <h1 className="ttl">{title}</h1> : null}
    <span className="grow" />
    {children}
  </header>
)
