import { expect, test } from '@playwright/test'

test('brand navigation reaches every first-party route', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '测一测' }).click()
  await expect(page).toHaveURL(/\/tests$/)
  await page.getByRole('link', { name: '读一读' }).click()
  await expect(page).toHaveURL(/\/journal$/)
  await page.getByRole('link', { name: '关于彩绪' }).click()
  await expect(page).toHaveURL(/\/about$/)
})
