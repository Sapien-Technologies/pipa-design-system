import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { createThemeInitScript } from '../src/shared/utils/theme-script.js'

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
})
afterEach(() => { vi.unstubAllGlobals(); delete document.documentElement.dataset.theme; delete document.documentElement.dataset.rail })

describe('configured theme initialization', () => {
  it('uses custom keys for both theme and rail before mount', () => {
    localStorage.setItem('example-theme', 'dark')
    localStorage.setItem('example-rail', 'collapsed')
    new Function(createThemeInitScript({ theme: 'example-theme', rail: 'example-rail' }))()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.dataset.rail).toBe('collapsed')
  })

  it('keeps hostile key text inside a string and inside its HTML script element', () => {
    const key = '</script><script>window.injected=true</script>\u2028\u2029&"'
    localStorage.setItem(key, 'dark')
    const script = createThemeInitScript({ theme: key, rail: 'other-key' })
    expect(script).not.toMatch(/<|>|\u2028|\u2029/)
    const template = document.createElement('template')
    template.innerHTML = `<script>${script}</script>`
    expect(template.content.querySelectorAll('script')).toHaveLength(1)
    expect(template.content.querySelector('script')?.textContent).toBe(script)
    new Function(script)()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect('injected' in window).toBe(false)
  })

  it('rejects empty or malformed keys as configuration misuse', () => {
    expect(() => createThemeInitScript({ theme: '', rail: 'r' })).toThrow(TypeError)
    expect(() => createThemeInitScript(JSON.parse('{"theme":42,"rail":"r"}'))).toThrow(TypeError)
  })
})
