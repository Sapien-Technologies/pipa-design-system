import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import * as design from '../src/index.js'

const root = join(__dirname, '..')

describe('the package surface', () => {
  it('exports only the supported entries', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { exports: Record<string, string> }
    expect(Object.keys(pkg.exports)).toEqual(['.', './styles.css', './tokens.css', './theme-bridge.css', './status-previous.css'])
  })

  it('re-exports the shell icon set by name, from lucide', () => {
    const icons = Object.keys(design).filter((k) => /^[A-Z]/.test(k) && typeof (design as Record<string, unknown>)[k] === 'object')
      .filter((k) => !['Rail', 'RailItem'].includes(k))
    expect(readFileSync(join(root, 'src/icons.ts'), 'utf8')).toMatch(/from 'lucide-react'/)
    for (const name of ['SquareKanban', 'PanelLeftClose', 'PanelLeftOpen', 'Sun', 'Moon', 'LogIn', 'LogOut', 'Mail', 'CircleAlert', 'X', 'Ellipsis', 'Settings']) {
      expect(icons).toContain(name)
    }
  })

  it('depends on one icon package', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { dependencies: Record<string, string> }
    const iconPkgs = Object.keys(pkg.dependencies).filter((d) => /icon|lucide|heroicons|phosphor|feather/.test(d))
    expect(iconPkgs).toEqual(['lucide-react'])
  })
})
