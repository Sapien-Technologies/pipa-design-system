
import type { JSX } from 'react'
// Source: docs/design-system/generators/shared/shell.py rail() items; styles .rail-item and the
// collapsed [data-tip] tooltip in shell.css.
import type { LucideIcon } from 'lucide-react'
import { NavLink, type LinkComponent } from './NavLink.js'

export interface RailItemProps {
  href: string
  icon: LucideIcon
  label: string
  active?: boolean
  /** A badge count; collapsed, it moves to the icon's corner. */
  count?: number | undefined
  /** The app's router link (next/link); a plain anchor when absent. */
  link?: LinkComponent
}

export const RailItem = ({ href, icon: Icon, label, active = false, count, link }: RailItemProps): JSX.Element => (
  <NavLink
    link={link}
    href={href}
    className={active ? 'rail-item active' : 'rail-item'}
    aria-label={count === undefined ? label : `${label} ${count > 99 ? `99+ (${count} total)` : count}`}
    aria-current={active ? 'page' : undefined}
    data-tip={label}
  >
    <Icon size={17} aria-hidden="true" className="ic" />
    <span className="rail-label">{label}</span>
    {count === undefined ? null : <span className="count" aria-hidden="true"> {count > 99 ? '99+' : count}</span>}
  </NavLink>
)
