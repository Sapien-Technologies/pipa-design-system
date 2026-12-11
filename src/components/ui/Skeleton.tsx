
import type { JSX } from 'react'
// Source: .skeleton in docs/design-system/generators/shared/css.py; the shimmer stops under reduced motion.
// Widths are classes, not a style attribute: the CSP's style-src admits no inline style.
const WIDTH = { full: 'w-full', '75%': 'w-[75%]', '70%': 'w-[70%]', '60%': 'w-[60%]', '40%': 'w-[40%]', '35%': 'w-[35%]' } as const

export type SkeletonWidth = keyof typeof WIDTH

export interface SkeletonProps {
  width?: SkeletonWidth | undefined
}

export const Skeleton = ({ width = 'full' }: SkeletonProps): JSX.Element => <span className={`skeleton ${WIDTH[width]}`} aria-hidden="true" />
