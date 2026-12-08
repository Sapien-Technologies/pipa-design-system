import { test, expect } from '@playwright/test'

for (const width of [1440, 390]) for (const theme of ['light', 'dark'] as const) for (const collapsed of [false, true]) {
  test(`original/extracted equality ${width} ${theme} ${collapsed ? 'collapsed' : 'expanded'}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const query = `theme=${theme}&collapsed=${collapsed ? 1 : 0}`
    await page.goto(`/?source=baseline&${query}`)
    await expect(page.locator('.screen')).toBeVisible()
    const original = await page.screenshot({ animations: 'disabled', fullPage: true })
    await page.goto(`/?source=current&${query}`)
    await expect(page.getByRole('group', { name: 'Theme' })).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await expect(page.locator('.rail')).toHaveClass(collapsed ? 'rail collapsed' : 'rail')
    const extracted = await page.screenshot({ animations: 'disabled', fullPage: true })
    expect(extracted.equals(original)).toBe(true)
  })
}

test('theme choice and rail respond immediately; reduced-motion skeleton stays still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?source=current&theme=light')
  await page.getByRole('button', { name: 'Dark', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Collapse navigation' }).click()
  await expect(page.locator('.rail')).toHaveClass('rail collapsed')
  expect(await page.locator('.skeleton').first().evaluate(el => getComputedStyle(el).animationName)).toBe('none')
  await page.getByRole('button', { name: 'Expand navigation' }).focus()
  expect(await page.getByRole('button', { name: 'Expand navigation' }).evaluate(el => getComputedStyle(el, '::after').content)).toContain('Expand navigation')
})
