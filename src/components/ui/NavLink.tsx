
import type { JSX } from 'react'
import type { ComponentType, ReactNode } from 'react'

/** What a navigation primitive hands its link: an href, its class and names, and an optional click. */
export interface NavLinkProps {
  href: string
  className?: string | undefined
  children?: ReactNode
  onClick?: (() => void) | undefined
  'aria-label'?: string | undefined
  'aria-current'?: 'page' | undefined
  'data-tip'?: string | undefined
}

/** Any component that renders an anchor from those props (the app passes next/link in this shape). */
export type LinkComponent = ComponentType<NavLinkProps>

/** Renders the app's router link when one is given, so the package never imports a framework. */
export const NavLink = ({ link: Link, ...props }: NavLinkProps & { link?: LinkComponent | undefined }): JSX.Element =>
  Link ? <Link {...props} /> : <a {...props} />
