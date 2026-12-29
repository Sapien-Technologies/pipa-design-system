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
      name: `${name}${fill}`, color: style.color, background: style.backgroundColor,
      wantColor: themed(`--status-${family}-${fill ? 'on-solid' : 'ink'}`),
      wantBackground: themed(`--status-${family}-${fill ? 'solid' : 'tint'}`),
      contrast: contrast(paint(style.color), back),
    }
    const dot = el.insertBefore(document.createElement('span'), el.firstChild)
    dot.className = 'pill-dot'
    const box = () => ({ font: style.fontSize, padding: style.padding, gap: style.columnGap, height: style.height })
    const medium = box()
    const spot = getComputedStyle(dot)
    const mark = { width: spot.width, height: spot.height, radius: spot.borderRadius, color: spot.backgroundColor }
    el.classList.add('pill-sm')
    const small = box()
    el.remove()
    return { ...out, medium, small, mark }
  }))
  const count = getComputedStyle(document.querySelector('.rail-item .count')!)
  return {
    theme: document.documentElement.dataset['theme'],
    badges,
    count: { color: count.color, background: count.backgroundColor, contrast: contrast(paint(count.color), paint(count.backgroundColor)) },
    warning: { color: themed('--status-warning-on-solid'), background: themed('--status-warning-solid') },
  }
}, FAMILIES)

for (const theme of ['light', 'dark'] as const) for (const collapsed of [0, 1]) {
  test(`badges and the menu count use their status colours and stay readable, ${theme} ${collapsed ? 'collapsed' : 'expanded'}`, async ({ page }) => {
    // The gallery follows the browser's own light or dark setting once it loads, so the URL alone does not hold a theme.
    await page.emulateMedia({ colorScheme: theme })
    await page.goto(`/?source=current&theme=${theme}&collapsed=${collapsed}`)
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await expect(page.locator('.rail-item .count').first()).toBeVisible()
    const { theme: measured, badges, count, warning } = await read(page)
    expect(measured).toBe(theme)
    expect(badges).toHaveLength(12)
    for (const badge of badges) {
      expect.soft(badge.color, badge.name).toBe(badge.wantColor)
      expect.soft(badge.background, badge.name).toBe(badge.wantBackground)
      expect.soft(badge.contrast, badge.name).toBeGreaterThanOrEqual(4.5)
      expect.soft(badge.medium, badge.name).toEqual({ font: '12px', padding: '0px 9px', gap: '5px', height: '22px' })
      expect.soft(badge.small, badge.name).toEqual({ font: '11px', padding: '3px 7px', gap: '5px', height: '22px' })
      expect.soft(badge.mark, badge.name).toEqual({ width: '5px', height: '5px', radius: '50%', color: badge.color })
    }
    expect(count).toMatchObject(warning)
    expect(count.contrast).toBeGreaterThanOrEqual(4.5)
  })
}
