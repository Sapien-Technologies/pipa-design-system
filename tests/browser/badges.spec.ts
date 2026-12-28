import { test, expect, type Page } from '@playwright/test'

const FAMILIES = { pos: 'positive', neg: 'negative', warn: 'warning', info: 'info', neu: 'neutral', brand: 'brand' }

/** Paints a colour over the page on a canvas, so a see-through tint is measured as it is seen. */
const read = (page: Page) => page.evaluate((families) => {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const paint = (...layers: string[]) => {
    ctx.clearRect(0, 0, 1, 1)
    for (const layer of layers) { ctx.fillStyle = layer; ctx.fillRect(0, 0, 1, 1) }
    return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  const lum = (rgb: number[]) => {
    const [r, g, b] = rgb.map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 })
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
  }
  const contrast = (a: number[], b: number[]) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
  const root = document.querySelector('main')!
  const themed = (name: string) => {
    const probe = root.appendChild(document.createElement('i'))
    probe.style.color = `var(${name})`
    const value = getComputedStyle(probe).color
    probe.remove()
    return value
  }
  const page = document.documentElement.dataset['theme'] === 'dark' ? '#000' : '#fff'
  const badges = Object.entries(families).flatMap(([name, family]) => ['', ' pill-solid'].map((fill) => {
    const el = root.appendChild(document.createElement('span'))
    el.className = `pill pill-${name}${fill}`
    el.textContent = 'State'
    const style = getComputedStyle(el)
    const back = paint(page, style.backgroundColor)
    const out = {
      name: `${name}${fill}`, color: style.color, background: style.backgroundColor, size: style.fontSize,
      wantColor: themed(`--status-${family}-${fill ? 'on-solid' : 'ink'}`),
      wantBackground: themed(`--status-${family}-${fill ? 'solid' : 'tint'}`),
      contrast: contrast(paint(style.color), back),
    }
    el.classList.add('pill-sm')
    const small = getComputedStyle(el).fontSize
    el.remove()
    return { ...out, small }
  }))
  const count = getComputedStyle(document.querySelector('.rail-item .count')!)
  return {
    badges,
    count: { color: count.color, background: count.backgroundColor, contrast: contrast(paint(count.color), paint(count.backgroundColor)) },
    warning: { color: themed('--status-warning-on-solid'), background: themed('--status-warning-solid') },
  }
}, FAMILIES)

for (const theme of ['light', 'dark'] as const) for (const collapsed of [0, 1]) {
  test(`badges and the menu count use their status colours and stay readable, ${theme} ${collapsed ? 'collapsed' : 'expanded'}`, async ({ page }) => {
    await page.goto(`/?source=current&theme=${theme}&collapsed=${collapsed}`)
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await expect(page.locator('.rail-item .count').first()).toBeVisible()
    const { badges, count, warning } = await read(page)
    expect(badges).toHaveLength(12)
    for (const badge of badges) {
      expect.soft(badge.color, badge.name).toBe(badge.wantColor)
      expect.soft(badge.background, badge.name).toBe(badge.wantBackground)
      expect.soft(badge.contrast, badge.name).toBeGreaterThanOrEqual(4.5)
      expect.soft([badge.size, badge.small], badge.name).toEqual(['12px', '11px'])
    }
    expect(count).toMatchObject(warning)
    expect(count.contrast).toBeGreaterThanOrEqual(4.5)
  })
}
