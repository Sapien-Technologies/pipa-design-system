
import type { JSX } from 'react'
// Source: docs/design-system/generators/shared/shell.py bottom_nav(); styles .bottom-nav, .bn-item in shell.css.
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { NavLink, type LinkComponent } from './NavLink.js'

export const BottomNav = ({ children }: { children: ReactNode }): JSX.Element => (
  <nav className="bottom-nav" aria-label="Sections">{children}</nav>
)

export interface BottomNavItemProps {
  href: string
  icon: LucideIcon
  label: string
  active?: boolean
  link?: LinkComponent
}

export const BottomNavItem = ({ href, icon: Icon, label, active = false, link }: BottomNavItemProps): JSX.Element => (
  <NavLink link={link} href={href} className={active ? 'bn-item active' : 'bn-item'} aria-current={active ? 'page' : undefined}>
    <Icon size={19} aria-hidden="true" />
    {label}
  </NavLink>
)
