import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { OrbButton } from '../src/components/ui/OrbButton.js'
import { Rail, TopBar } from '../src/index.js'

afterEach(cleanup)

describe('consumer branding', () => {
  it('names the orb from the supplied product without showing extra text', () => {
    render(<OrbButton label="Ask Example" />)
    const button = screen.getByRole('button', { name: 'Ask Example' })
    expect(button.title).toBe('Ask Example')
    expect(button.textContent).toBe('')
  })

  it('renders a substitute brand throughout shared shell output', () => {
    const html = renderToStaticMarkup(<Rail brand={<span>Example</span>} collapsed={false} onToggle={() => {}}>
      <TopBar title="Example workspace"><OrbButton label="Ask Example" /></TopBar>
    </Rail>)
    expect(html).toContain('Example workspace')
    expect(html).toContain('Ask Example')
    expect(html).not.toContain('Atlas')
  })
})
