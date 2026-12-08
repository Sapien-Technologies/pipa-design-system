
import type { JSX } from 'react'
// Source: docs/design-system/generators/shared/shell.py rail() toggle; styles .rail-toggle in shell.css.
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface RailToggleProps {
  collapsed: boolean
  onToggle: () => void
}

export const RailToggle = ({ collapsed, onToggle }: RailToggleProps): JSX.Element => (
  <button
    type="button"
    className="rail-toggle"
    aria-expanded={!collapsed}
    aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
    aria-keyshortcuts="Meta+B Control+B"
    data-tip={`${collapsed ? 'Expand' : 'Collapse'} navigation (Cmd/Ctrl+B)`}
    onClick={onToggle}
  >
    <ChevronLeft size={14} className="ic-collapse" aria-hidden="true" />
    <ChevronRight size={14} className="ic-expand" aria-hidden="true" />
  </button>
)
