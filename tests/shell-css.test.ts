import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const repo = join(__dirname, 'fixtures')
const shell = readFileSync(join(__dirname, '..', 'src', 'styles', 'shell.css'), 'utf8')
const proto = readFileSync(join(repo, 'prototype-css.txt'), 'utf8')
const protoShell = proto.slice(proto.indexOf('SHELL = r"""'), proto.indexOf('BOARD = r"""'))

const classes = (css: string) => new Set([...css.matchAll(/\.([a-z][\w-]*)/g)].map((m) => m[1] ?? ''))
// The mockup page's own classes, left out on purpose: they draw the gallery, not the app.
const GALLERY = new Set(['gallery-h', 'frame-label', 'frame-wrap', 'frame', 'desktop', 'phone', 'chrome', 'dots', 'dot', 'dot-r', 'dot-y', 'dot-g', 'url', 'short'])

describe('shell.css against the prototype', () => {
  it('keeps every prototype shell class except the gallery and frame classes', () => {
    const ours = classes(shell)
    const missing = [...classes(protoShell)].filter((c) => !GALLERY.has(c) && !ours.has(c))
    expect(missing).toEqual([])
  })

  it('uses a viewport media query, never the frame container query', () => {
    expect(shell).not.toContain('@container')
    expect(shell).toContain('@media (max-width: 640px)')
  })

  it('stops the shimmer and the rail transition under reduced motion', () => {
    expect(shell).toMatch(/prefers-reduced-motion: reduce\) \{ \.skeleton \{ animation: none; \} \}/)
    expect(shell).toMatch(/prefers-reduced-motion: reduce\) \{ \.rail \{ transition: none; \} \}/)
  })

  it('shows a tooltip on hover only for a fine pointer that can hover', () => {
    const hover = shell.indexOf('[data-tip]:hover::after')
    const media = shell.lastIndexOf('@media (hover: hover) and (pointer: fine)', hover)
    expect(hover).toBeGreaterThan(0)
    expect(media).toBeGreaterThan(0)
    expect(shell.slice(media, hover)).not.toContain('}')
  })

  it('paints every badge, soft and solid, from its own status family', () => {
    for (const [name, family] of Object.entries({ pos: 'positive', neg: 'negative', warn: 'warning', info: 'info', neu: 'neutral', brand: 'brand' })) {
      const v = (role: string) => `var(--status-${family}-${role})`
      expect(shell).toContain(`.pill-${name} { color: ${v('ink')}; background: ${v('tint')}; border-color: ${v('border')}; }`)
      expect(shell).toContain(`.pill-${name}.pill-solid { color: ${v('on-solid')}; background: ${v('solid')}; border-color: ${v('border')}; }`)
    }
  })

  it('reads the menu count from its two roles, set to the warning solid pair', () => {
    expect(shell).toContain('--rail-badge-bg: var(--status-warning-solid); --rail-badge-ink: var(--status-warning-on-solid);')
    expect(shell).toMatch(/\n\.rail-item \.count \{[^}]*color: var\(--rail-badge-ink\); background: var\(--rail-badge-bg\);/)
  })

  it('imports Tailwind, the tokens, the bridge and the shell in that order', () => {
    const index = readFileSync(join(__dirname, '..', 'src', 'styles', 'index.css'), 'utf8')
    const order = ['"tailwindcss"', 'tokens.css', 'theme-bridge.css', './shell.css'].map((s) => index.indexOf(s))
    expect(order.every((n) => n >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })
})
