
import type { JSX } from 'react'
// Source: .skeleton, .sr-only and .loading in docs/design-system/generators/shared/css.py.
// A wait on data is drawn in the shape of what replaces it, never as words: the label is for screen readers only.
import { Skeleton, type SkeletonWidth } from './Skeleton.js'

export type LoadingShape = 'lines' | 'rows' | 'cards'

export interface LoadingSkeletonProps {
  /** What is loading, read by screen readers only ("Loading comments"). */
  label: string
  shape?: LoadingShape
  count?: number
  className?: string
}

const LINE_WIDTHS: readonly SkeletonWidth[] = ['40%', 'full', '70%']
const CARD_WIDTHS: readonly SkeletonWidth[] = ['35%', '75%', 'full', '60%']

const Lines = ({ count }: { count: number }) => <>{Array.from({ length: count }, (_, i) => <Skeleton key={i} width={LINE_WIDTHS[i % LINE_WIDTHS.length]} />)}</>

const Rows = ({ count }: { count: number }) => <>{Array.from({ length: count }, (_, i) => (
  <span key={i} className="loading-item"><Skeleton width="40%" /><Skeleton width="70%" /></span>
))}</>

const Cards = ({ count }: { count: number }) => <>{Array.from({ length: count }, (_, i) => (
  <span key={i} className="card loading-card">{CARD_WIDTHS.map((width, n) => <Skeleton key={n} width={width} />)}</span>
))}</>

export const LoadingSkeleton = ({ label, shape = 'lines', count = 3, className }: LoadingSkeletonProps): JSX.Element => (
  <div className={`loading loading-${shape}${className ? ` ${className}` : ''}`} aria-busy="true">
    <span role="status" className="sr-only">{label}</span>
    {shape === 'rows' ? <Rows count={count} /> : shape === 'cards' ? <Cards count={count} /> : <Lines count={count} />}
  </div>
)

export interface LoadingTableRowProps {
  label: string
  columns: number
}

/** One table row of skeleton cells, so a table keeps its columns while it waits. */
export const LoadingTableRow = ({ label, columns }: LoadingTableRowProps): JSX.Element => (
  <tr className="loading-row" aria-busy="true">
    {Array.from({ length: columns }, (_, i) => (
      <td key={i}>{i === 0 ? <span role="status" className="sr-only">{label}</span> : null}<Skeleton width={i === 0 ? '70%' : '40%'} /></td>
    ))}
  </tr>
)
