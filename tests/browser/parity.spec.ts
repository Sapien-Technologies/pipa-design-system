import { test, expect, type Page } from '@playwright/test'

// The pointer starts over the rail, whose handle shows on hover; park it on the page's far edge and let
// fonts and one frame settle, so both pictures are taken in the same state on every platform.
const settle = async (page: Page, width: number): Promise<void> => {
  await page.mouse.move(width - 1, 999)
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })
}

for (const width of [1440, 390]) for (const theme of ['light', 'dark'] as const) for (const collapsed of [false, true]) {
  test(`original/extracted equality ${width} ${theme} ${collapsed ? 'collapsed' : 'expanded'}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    const query = `theme=${theme}&collapsed=${collapsed ? 1 : 0}`
    await page.goto(`/?source=baseline&${query}`)
    await expect(page.locator('.screen')).toBeVisible()
    await settle(page, width)
    const original = await page.screenshot({ animations: 'disabled', fullPage: true })
    await page.goto(`/?source=current&${query}`)
    await expect(page.getByRole('group', { name: 'Theme' })).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await expect(page.locator('.rail')).toHaveClass(collapsed ? 'rail collapsed' : 'rail')
    await settle(page, width)
    const extracted = await page.screenshot({ animations: 'disabled', fullPage: true })
    if (!extracted.equals(original)) {
      await testInfo.attach('original.png', { body: original, contentType: 'image/png' })
      await testInfo.attach('extracted.png', { body: extracted, contentType: 'image/png' })
    }
    expect(extracted.equals(original), 'the two screenshots are attached to this test').toBe(true)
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
