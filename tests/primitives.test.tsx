import { describe, expect, it, afterEach } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { CircleAlert, Settings, SquareKanban } from '../src/index.js'
import { Banner } from '../src/components/ui/Banner.js'
import { BottomNav, BottomNavItem } from '../src/components/ui/BottomNav.js'
import { Button } from '../src/components/ui/Button.js'
import { EmptyState } from '../src/components/ui/EmptyState.js'
import { Eyebrow } from '../src/components/ui/Eyebrow.js'
import { GlassCard } from '../src/components/ui/GlassCard.js'
import { IconButton } from '../src/components/ui/IconButton.js'
import { LoadingSkeleton, LoadingTableRow } from '../src/components/ui/LoadingSkeleton.js'
import { NavLink, type LinkComponent } from '../src/components/ui/NavLink.js'
import { Pill } from '../src/components/ui/Pill.js'
import { Rail } from '../src/components/ui/Rail.js'
import { RailItem } from '../src/components/ui/RailItem.js'
import { RailToggle } from '../src/components/ui/RailToggle.js'
import { SegmentedControl } from '../src/components/ui/SegmentedControl.js'
import { Skeleton } from '../src/components/ui/Skeleton.js'
import { Tooltip } from '../src/components/ui/Tooltip.js'
import { TopBar } from '../src/components/ui/TopBar.js'

afterEach(() => { cleanup(); delete document.documentElement.dataset['theme'] })

const both = (fn: () => void) => {
  for (const theme of ['light', 'dark']) {
    document.documentElement.dataset['theme'] = theme
    fn()
    cleanup()
  }
}

describe('primitives', () => {
  it('NavLink forwards router props and falls back to a native anchor', () => {
    const { rerender } = render(<NavLink href="/example">Example</NavLink>)
    expect(screen.getByRole('link', { name: 'Example' }).getAttribute('href')).toBe('/example')
    const Link: LinkComponent = props => <a data-router="custom" {...props} />
    rerender(<NavLink href="/example" link={Link} aria-current="page">Example</NavLink>)
    expect(screen.getByRole('link', { name: 'Example' }).getAttribute('data-router')).toBe('custom')
    expect(screen.getByRole('link', { name: 'Example' }).getAttribute('aria-current')).toBe('page')
  })

  it('RailToggle calls the consumer and reflects expanded state', () => {
    let count = 0
    const { rerender } = render(<RailToggle collapsed onToggle={() => { count++ }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Expand navigation' }))
    expect(count).toBe(1)
    rerender(<RailToggle collapsed={false} onToggle={() => { count++ }} />)
    expect(screen.getByRole('button', { name: 'Collapse navigation' }).getAttribute('aria-expanded')).toBe('true')
  })
  it.each([0, 1, 82, 99, 100])('caps the visual count %s without losing the accessible total', (count) => {
    render(<RailItem href="/escalations" icon={CircleAlert} label="Escalations" count={count} />)
    const link = screen.getByRole('link', { name: `Escalations ${count > 99 ? `99+ (${count} total)` : count}` })
    expect(link.querySelector('.count')?.textContent?.trim()).toBe(count > 99 ? '99+' : String(count))
    expect(link.querySelector('.count')?.getAttribute('aria-hidden')).toBe('true')
  })

  it('places the toggle outside the brand and names its keyboard shortcut', () => {
    render(<Rail brand={<span>Brand</span>} collapsed={false} onToggle={() => {}}>Links</Rail>)
    const toggle = screen.getByRole('button', { name: 'Collapse navigation' })
    expect(toggle.closest('.brand')).toBeNull()
    expect(toggle.getAttribute('aria-keyshortcuts')).toBe('Meta+B Control+B')
    expect(toggle.getAttribute('data-tip')).toContain('Cmd/Ctrl+B')
  })
  it('Rail renders the brand, the items, the toggle and the foot, and flips its collapsed state', () => both(() => {
    let toggled = 0
    const { container, rerender } = render(
      <Rail brand={<span>brand</span>} collapsed={false} onToggle={() => { toggled++ }} foot={<span>foot</span>}>
        <RailItem href="/board" icon={SquareKanban} label="Board" active count={3} />
      </Rail>,
    )
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    expect(nav.className).toBe('rail')
    const toggle = screen.getByRole('button', { name: 'Collapse navigation' })
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    fireEvent.click(toggle)
    expect(toggled).toBe(1)
    rerender(
      <Rail brand={<span>brand</span>} collapsed onToggle={() => {}}>
        <RailItem href="/board" icon={SquareKanban} label="Board" />
      </Rail>,
    )
    expect(nav.className).toBe('rail collapsed')
    expect(screen.getByRole('button', { name: 'Expand navigation' }).getAttribute('aria-expanded')).toBe('false')
    expect(container.querySelector('.rail-spacer')).not.toBeNull()
  }))

  it('RailItem carries its name, tooltip, active treatment and count', () => both(() => {
    render(<RailItem href="/board" icon={SquareKanban} label="Board" active count={2} />)
    const link = screen.getByRole('link', { name: 'Board 2' })
    expect(link.className).toBe('rail-item active')
    expect(link.getAttribute('data-tip')).toBe('Board')
    expect(link.getAttribute('aria-current')).toBe('page')
    expect(link.querySelector('.rail-label')?.textContent).toBe('Board')
    expect(link.querySelector('.count')?.textContent?.trim()).toBe('2')
  }))

  it('RailItem renders the router link it is given', () => {
    const Link: LinkComponent = (p) => <a data-router="yes" {...p} />
    render(<RailItem href="/settings" icon={Settings} label="Settings" link={Link} />)
    expect(screen.getByRole('link', { name: 'Settings' }).getAttribute('data-router')).toBe('yes')
  })

  it('Tooltip adds data-tip to its child', () => {
    render(<Tooltip label="Board"><button type="button">x</button></Tooltip>)
    expect(screen.getByRole('button').getAttribute('data-tip')).toBe('Board')
  })

  it('TopBar, IconButton and Button carry the prototype classes and names', () => both(() => {
    render(<TopBar title="Board"><IconButton icon={Settings} label="Settings" /><Button variant="secondary" small>Go</Button></TopBar>)
    expect(screen.getByRole('banner').className).toBe('topbar')
    expect(screen.getByRole('heading', { name: 'Board' }).className).toBe('ttl')
    expect(screen.getByRole('button', { name: 'Settings' }).className).toBe('iconbtn')
    expect(screen.getByRole('button', { name: 'Go' }).className).toBe('btn btn-secondary btn-sm')
  }))

  it('SegmentedControl is a named group with aria-pressed on the chosen option', () => both(() => {
    const picked: string[] = []
    render(<SegmentedControl label="Scope" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value="a" onChange={(v) => picked.push(v)} />)
    const group = screen.getByRole('group', { name: 'Scope' })
    expect(group.className).toBe('seg')
    expect(screen.getByRole('button', { name: 'A' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: 'B' }).getAttribute('aria-pressed')).toBe('false')
    fireEvent.click(screen.getByRole('button', { name: 'B' }))
    expect(picked).toEqual(['b'])
  }))

  it('GlassCard, Pill, Eyebrow, Skeleton, EmptyState and Banner render their classes', () => both(() => {
    const { container } = render(
      <GlassCard as="section" aria-label="Panel">
        <Pill tone="warning">Held</Pill><Eyebrow>More</Eyebrow><Skeleton width="40%" />
        <EmptyState icon={CircleAlert} title="Nothing here">Clear the filter.</EmptyState>
        <Banner tone="negative" icon={CircleAlert}>Down</Banner>
      </GlassCard>,
    )
    expect(screen.getByRole('region', { name: 'Panel' }).className).toBe('card')
    expect(screen.getByText('Held').className).toBe('pill pill-warn')
    expect(screen.getByText('More').className).toBe('eyebrow')
    const skeleton = container.querySelector('.skeleton')
    expect(skeleton?.getAttribute('aria-hidden')).toBe('true')
    expect(skeleton?.getAttribute('style')).toBeNull()
    expect(screen.getByRole('heading', { name: 'Nothing here' }).parentElement?.className).toBe('empty')
    expect(screen.getByRole('alert').className).toBe('banner banner-neg')
  }))

  it('Pill keeps its default markup and adds a class only for a solid fill or a small size', () => both(() => {
    const { container, rerender } = render(<Pill>Not built</Pill>)
    expect(container.innerHTML).toBe('<span class="pill pill-neu">Not built</span>')
    rerender(<Pill tone="neutral" fill="soft" size="md" dot={false}>Not built</Pill>)
    expect(container.innerHTML).toBe('<span class="pill pill-neu">Not built</span>')
    for (const [tone, name] of [['positive', 'pos'], ['negative', 'neg'], ['warning', 'warn'], ['info', 'info'], ['neutral', 'neu'], ['brand', 'brand']] as const) {
      rerender(<Pill tone={tone} fill="solid" size="sm">State</Pill>)
      expect(screen.getByText('State').className).toBe(`pill pill-${name} pill-solid pill-sm`)
    }
  }))

  it('Pill hides its dot from screen readers and keeps an icon passed as a child', () => both(() => {
    const { container } = render(<Pill tone="info" dot><CircleAlert aria-hidden="true" />Running</Pill>)
    const dot = container.querySelector('.pill-dot')
    expect(dot?.getAttribute('aria-hidden')).toBe('true')
    expect(dot?.nextElementSibling?.tagName).toBe('svg')
    expect(container.textContent).toBe('Running')
  }))

  it('BottomNav names its landmark and marks the active item', () => both(() => {
    render(<BottomNav><BottomNavItem href="/board" icon={SquareKanban} label="Board" active /></BottomNav>)
    expect(screen.getByRole('navigation', { name: 'Sections' }).className).toBe('bottom-nav')
    const item = screen.getByRole('link', { name: 'Board' })
    expect(item.className).toBe('bn-item active')
    expect(item.getAttribute('aria-current')).toBe('page')
  }))

  it('LoadingSkeleton draws each shape with a hidden status and no visible words', () => both(() => {
    for (const shape of ['lines', 'rows', 'cards'] as const) {
      const { container } = render(<LoadingSkeleton label={`Waiting on ${shape}`} shape={shape} count={2} />)
      const region = container.firstElementChild
      expect(region?.className).toBe(`loading loading-${shape}`)
      expect(region?.getAttribute('aria-busy')).toBe('true')
      const status = screen.getByRole('status')
      expect(status.textContent).toBe(`Waiting on ${shape}`)
      expect(status.className).toBe('sr-only')
      expect(container.querySelectorAll('.skeleton').length).toBe(shape === 'lines' ? 2 : shape === 'rows' ? 4 : 8)
      expect(container.querySelector('[style]')).toBeNull()
      cleanup()
    }
  }))

  it('LoadingTableRow keeps the table\'s columns with one hidden status', () => both(() => {
    const { container } = render(<table><tbody><LoadingTableRow label="Waiting on rows" columns={5} /></tbody></table>)
    const row = container.querySelector('tr')
    expect(row?.getAttribute('aria-busy')).toBe('true')
    expect(row?.querySelectorAll('td').length).toBe(5)
    expect(screen.getByRole('status').textContent).toBe('Waiting on rows')
  }))
})
