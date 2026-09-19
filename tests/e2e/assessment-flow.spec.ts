import { test, expect } from '@playwright/test'
import { assessmentRegistry } from '../../lib/assessments/registry'

test('real runner completes, resumes after reload, downloads an anonymous card, and erases progress', async ({ page }) => {
  await page.goto('http://127.0.0.1:3101/tests/e2e/fixtures/index.html')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: '开始测试' }).click()
  await page.getByRole('radio', { name: '有时' }).check()
  await page.getByRole('button', { name: '下一题' }).click()
  await page.reload()
  await expect(page.getByText(/发现本机记录/)).toBeVisible()
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: '继续测试' }).click()
  await page.getByRole('radio', { name: '经常' }).check()
  await page.getByRole('button', { name: '查看结果' }).click()
  await expect(page.getByRole('heading', { name: '给自己一点空间' })).toBeVisible()
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: '下载匿名分享卡' }).click()
  expect((await download).suggestedFilename()).toBe('sample-exploration-colorloops.svg')
  await page.reload()
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: '查看上次结果' }).click()
  await page.getByRole('button', { name: '清除本次本地记录' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: '开始测试' })).toBeDisabled()
})

test('homepage assessment link resolves, filters remain accessible, and local records can be cleared', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '测测此刻的心情' }).click()
  await expect(page).toHaveURL(/\/tests$/)
  await expect(page.getByRole('heading', { name: '给此刻的自己，一点了解。' })).toBeVisible()
  await page.getByRole('tab', { name: '彩绪探索' }).click()
  await expect(page.getByRole('tab', { name: '彩绪探索' })).toHaveAttribute('aria-selected', 'true')
  await page.getByRole('button', { name: '清除全部本地测评记录' }).click()
  await expect(page.getByRole('status')).toContainText('已清除')
})

for (const assessment of assessmentRegistry.filter((entry) => entry.release !== 'blocked')) {
  test(`${assessment.slug}: completes, reloads and clears a local assessment`, async ({ page }) => {
    await page.goto(`/tests/${assessment.slug}`)
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: '开始测试' }).click()
    for (const [index, question] of assessment.questions.entries()) {
      await page.getByRole('radio', { name: question.options[0].label, exact: true }).check()
      await page.getByRole('button', { name: index === assessment.questions.length - 1 ? '查看结果' : '下一题' }).click()
    }
    await expect(page.getByRole('link', { name: '分享测试链接' })).toHaveAttribute('href', `/tests/${assessment.slug}`)
    const cardUrl = await page.getByRole('link', { name: '下载匿名分享卡' }).getAttribute('href')
    const card = decodeURIComponent(cardUrl!.split(',').slice(1).join(','))
    expect(card).toContain(assessment.title)
    expect(card).toContain('不是诊断')
    expect(card).not.toMatch(/本次得分|answers|updatedAt|resultId|姓名/)
    for (const question of assessment.questions) expect(card).not.toContain(question.prompt)
    expect(await page.evaluate((slug) => localStorage.getItem(`colorloops.assessment.${slug}`), assessment.slug)).not.toBeNull()
    await page.reload()
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: '查看上次结果' }).click()
    await page.getByRole('button', { name: '清除本次本地记录' }).click()
    await expect(page.getByRole('button', { name: '开始测试' })).toBeDisabled()
    expect(await page.evaluate((slug) => localStorage.getItem(`colorloops.assessment.${slug}`), assessment.slug)).toBeNull()
  })
}
