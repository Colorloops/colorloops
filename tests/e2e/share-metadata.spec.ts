import { expect, test } from '@playwright/test'
import { assessmentRegistry } from '../../lib/assessments/registry'
import { journalEntries } from '../../content/journal'

const origin = 'https://release.example.test'

test('canonical and share images use the configured public origin on every released route', async ({ page, request }) => {
  for (const path of ['/', '/tests', '/journal', '/about', ...assessmentRegistry.map(({ slug }) => `/tests/${slug}`), ...journalEntries.map(({ slug }) => `/journal/${slug}`)]) {
    await page.goto(path)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}${path === '/' ? '' : path}`)
    const images = await page.locator('meta[property="og:image"]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('content')!))
    expect(images.length, path).toBeGreaterThan(0)
    for (const image of images) {
      expect(new URL(image).origin).toBe(origin)
      const response = await request.get(new URL(image).pathname)
      expect(response.status(), image).toBe(200)
      expect(response.headers()['content-type']).toMatch(/image\//)
    }
    if (path.startsWith('/tests/')) {
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${origin}${path}`)
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')
    }
  }
})
