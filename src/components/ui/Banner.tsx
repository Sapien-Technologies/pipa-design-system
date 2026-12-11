
import type { JSX } from 'react'
// Source: .banner, .banner-warn, .banner-neg in docs/design-system/generators/shared/css.py.
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export interface BannerProps {
  tone: 'warning' | 'negative'
  icon: LucideIcon
  children: ReactNode
  action?: ReactNode
}

export const Banner = ({ tone, icon: Icon, children, action }: BannerProps): JSX.Element => (
  <div className={`banner ${tone === 'warning' ? 'banner-warn' : 'banner-neg'}`} role={tone === 'negative' ? 'alert' : 'status'}>
    <Icon size={16} aria-hidden="true" />
    <span className="grow">{children}</span>
    {action}
  </div>
)
