import { fireEvent, render, screen, within } from '@testing-library/react'
import HomePage from '@/app/page'
import { getEmotionTheme, type EmotionKey } from '@/lib/emotions'

afterEach(() => vi.unstubAllEnvs())

it('updates the feeling, companion, and recommendation, then resets them when skipped', () => {
  render(<HomePage />)
  const experience = screen.getByTestId('home-experience')
  const originalRecommendation = screen.getByTestId('emotion-recommendation').textContent
  expect(experience).toHaveAttribute('data-emotion', 'default')

  fireEvent.click(screen.getByRole('button', { name: '疲惫', exact: true }))
  expect(experience).toHaveAttribute('data-emotion', 'tired')
  expect(screen.getByRole('button', { name: '疲惫', exact: true })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('img', { name: /陪你放慢一点/ })).toHaveAttribute('data-expression', 'resting')
  expect(screen.getByRole('status')).toHaveTextContent('已选择疲惫')
  expect(screen.getByTestId('emotion-recommendation').textContent).not.toBe(originalRecommendation)

  fireEvent.click(screen.getByRole('button', { name: '跳过选择' }))
  expect(experience).toHaveAttribute('data-emotion', 'default')
  expect(screen.getByRole('button', { name: '疲惫', exact: true })).toHaveAttribute('aria-pressed', 'false')
  expect(screen.getByRole('status')).toHaveTextContent('尚未选择')
  expect(screen.getByTestId('emotion-recommendation')).toHaveTextContent(originalRecommendation!)
})

it.each(['anxious', 'tired', 'lonely', 'hurt', 'lost', 'unclear'] as EmotionKey[])(
  'keeps the %s accent within the approved Colorloops palette',
  (key) => {
    expect(['var(--coral)', 'var(--blush)', 'var(--violet)', 'var(--aqua)']).toContain(getEmotionTheme(key).accent)
  },
)

it.each([
  ['焦虑', 'anxious'], ['疲惫', 'tired'], ['孤独', 'lonely'],
  ['委屈', 'hurt'], ['迷茫', 'lost'], ['说不清', 'unclear'],
])('lets the visitor select %s without storing the feeling', (label, key) => {
  const storage = vi.spyOn(Storage.prototype, 'setItem')
  render(<HomePage />)
  fireEvent.click(screen.getByRole('button', { name: label, exact: true }))
  expect(screen.getByTestId('home-experience')).toHaveAttribute('data-emotion', key)
  expect(storage).not.toHaveBeenCalled()
  storage.mockRestore()
})

it('uses the configured external companion destination for all homepage chat actions', () => {
  vi.stubEnv('NEXT_PUBLIC_COMPANION_URL', 'https://companion.example.test/start')
  render(<HomePage />)
  const main = within(screen.getByRole('main'))
  for (const name of ['和 AI 伙伴聊聊', '从一句话开始', '和伙伴说说', '开始一段陪伴']) {
    expect(main.getByRole('link', { name })).toHaveAttribute('href', 'https://companion.example.test/start')
  }
  expect(main.getByRole('link', { name: '测测此刻的心情' })).toHaveAttribute('href', '/tests')
  expect(main.getByRole('link', { name: '翻开心绪杂志' })).toHaveAttribute('href', '/journal')
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  expect(screen.getByRole('region', { name: '未来的 10 次轻体验' })).toHaveTextContent('尚未开放')
})

it('keeps the homepage chat actions disabled while the product destination is unavailable', () => {
  vi.stubEnv('NEXT_PUBLIC_COMPANION_URL', undefined)
  render(<HomePage />)
  for (const name of ['和 AI 伙伴聊聊', '从一句话开始', '和伙伴说说', '开始一段陪伴']) {
    expect(screen.getByRole('button', { name })).toBeDisabled()
  }
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
})
