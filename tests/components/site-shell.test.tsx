import { fireEvent, render, screen, within } from '@testing-library/react'
import { SiteShell } from '@/components/brand/site-shell'

afterEach(() => vi.unstubAllEnvs())

it('uses the confirmed AI companion product when no override is configured', () => {
  vi.stubEnv('NEXT_PUBLIC_COMPANION_URL', undefined)
  render(<SiteShell><main>content</main></SiteShell>)

  expect(screen.getByRole('link', { name: '聊一聊' })).toHaveAttribute('href', 'https://ai.colorloops.app/')
  expect(screen.getByRole('link', { name: '免费开始使用' })).toHaveAttribute('href', 'https://ai.colorloops.app/')
})

it('provides the approved navigation and configured companion destination', () => {
  vi.stubEnv('NEXT_PUBLIC_COMPANION_URL', 'https://companion.example.test/start')
  render(<SiteShell><main>content</main></SiteShell>)

  expect(screen.getByRole('link', { name: '聊一聊' })).toHaveAttribute('href', 'https://companion.example.test/start')
  expect(screen.getByRole('link', { name: '测一测' })).toHaveAttribute('href', '/tests')
  expect(screen.getByRole('link', { name: '读一读' })).toHaveAttribute('href', '/journal')
  expect(screen.getByRole('link', { name: '关于彩绪' })).toHaveAttribute('href', '/about')
  expect(screen.getByRole('link', { name: '免费开始使用' })).toBeVisible()
  expect(screen.getByRole('link', { name: '免费开始使用' })).toHaveAttribute('href', 'https://companion.example.test/start')
  expect(screen.getByRole('main')).toHaveTextContent('content')
  expect(screen.getByRole('contentinfo')).toHaveTextContent('彩色心绪，皆有回响')
  expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Colorloops 彩绪首页' })).toHaveAttribute('href', '/')
})

it.each(['javascript:alert(1)', '/chat', 'not-a-url', 'https://user:secret@companion.example.test/start'])(
  'disables companion actions when an explicit product URL is invalid (%s)',
  (url) => {
    vi.stubEnv('NEXT_PUBLIC_COMPANION_URL', url)
    render(<SiteShell><main>content</main></SiteShell>)

    expect(screen.queryByRole('link', { name: '聊一聊' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: '免费开始使用' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: '聊一聊' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '免费开始使用' })).toBeDisabled()
    expect(screen.getByText('陪伴入口暂未开放')).toBeInTheDocument()
  },
)

it('opens the compact navigation and closes it with Escape', () => {
  render(<SiteShell><main>content</main></SiteShell>)
  const toggle = screen.getByRole('button', { name: '打开菜单' })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(toggle)
  expect(screen.getByRole('button', { name: '关闭菜单' })).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(screen.getByRole('navigation'), { key: 'Escape' })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  expect(toggle).toHaveFocus()
})
