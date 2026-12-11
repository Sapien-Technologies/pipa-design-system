
import type { JSX } from 'react'
// Source: docs/design-system/generators/shared/shell.py rail(); styles .rail, .brand, .rail-spacer in shell.css.
import type { ReactNode } from 'react'
import { RailToggle } from './RailToggle.js'

export interface RailProps {
  /** The brand block's mark, name and sub-line, rendered beside the toggle. */
  brand: ReactNode
  collapsed: boolean
  onToggle: () => void
  children: ReactNode
  /** Pinned to the foot of the rail, under a spacer. */
  foot?: ReactNode
}

export const Rail = ({ brand, collapsed, onToggle, children, foot }: RailProps): JSX.Element => (
  <nav className={collapsed ? 'rail collapsed' : 'rail'} aria-label="Sections">
    <div className="brand">
      {brand}
    </div>
    <RailToggle collapsed={collapsed} onToggle={onToggle} />
    {children}
    <span className="rail-spacer" />
    {foot}
  </nav>
)
