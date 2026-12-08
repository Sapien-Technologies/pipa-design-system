
import type { JSX } from 'react'
// Source: .eyebrow in docs/design-system/generators/shared/css.py.
import type { ReactNode } from 'react'

export const Eyebrow = ({ children }: { children: ReactNode }): JSX.Element => <span className="eyebrow">{children}</span>
