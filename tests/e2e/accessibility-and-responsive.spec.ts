import { expect, test } from '@playwright/test'
import { assessmentRegistry } from '../../lib/assessments/registry'
import { journalEntries } from '../../content/journal'

const routes = ['/', '/tests', '/journal', '/about', ...assessmentRegistry.map(({ slug }) => `/tests/${slug}`), ...journalEntries.map(({ slug }) => `/journal/${slug}`)]

for (const width of [390, 1440]) {
  test(`all released routes render without horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 })
    for (const route of routes) {
      const response = await page.goto(route)
      expect(response?.status(), route).toBe(200)
      await expect(page.getByRole('main')).toBeVisible()
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      expect(await page.locator('main').innerText(), route).not.toBe('')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), route).toBe(true)
    }
    await page.goto('/')
    await expect(page.getByRole('heading', { name: '让心绪有颜色，让陪伴有回响。' })).toBeVisible()
    await expect(page.getByRole('link', { name: '免费开始使用', exact: true })).toHaveAttribute('href', 'https://ai.colorloops.app/')
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true })
    await page.goto('/journal')
    await page.screenshot({ path: `test-results/journal-${width}.png`, fullPage: true })
  })
}

test('keyboard skip link, mobile menu and reduced motion remain usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: '跳至正文' })).toBeFocused()
  await expect(page.getByRole('link', { name: '跳至正文' })).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(page.locator('#site-content')).toBeFocused()
  const menu = page.getByRole('button', { name: '打开菜单' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('link', { name: '测一测', exact: true })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: '聊一聊', exact: true })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: '测一测', exact: true })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  const durations = await page.locator('.companion-body').evaluateAll((elements) => elements.map((el) => getComputedStyle(el).animationDuration))
  expect(durations.length).toBeGreaterThan(0)
  expect(durations.every((duration) => parseFloat(duration) <= 0.01)).toBe(true)
  await expect(page.getByRole('textbox')).toHaveCount(0)
  await expect(page.getByRole('region', { name: '未来的 10 次轻体验' })).toContainText('尚未开放')
})

test('professional scales are absent from the released registry and catalog', async ({ page }) => {
  expect(assessmentRegistry.every(({ kind }) => kind === 'exploration')).toBe(true)
  await page.goto('/tests')
  for (const slug of ['phq-9', 'gad-7', 'rses', 'asrs-6', 'pbi']) {
    await expect(page.locator(`a[href="/tests/${slug}"]`)).toHaveCount(0)
  }
})
