import { fireEvent, render, screen, within } from '@testing-library/react'
import { TestCatalog } from '@/components/tests/test-catalog'
import { exploration, syntheticProfessional } from '../fixtures/assessment'
import { loadLocalProgress, saveLocalProgress } from '@/lib/assessments/storage'

beforeEach(() => localStorage.clear())

it('filters by kind and search while excluding blocked definitions', () => {
  render(<TestCatalog assessments={[exploration, syntheticProfessional, { ...exploration, slug: 'blocked', title: '未审核测评', release: 'blocked' }]} />)
  expect(screen.queryByText('未审核测评')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: /合成专业测评（仅供软件测试）/ })).toHaveAttribute('href', '/tests/sample-professional')
  fireEvent.click(screen.getByRole('tab', { name: '彩绪探索' }))
  expect(screen.queryByRole('link', { name: /合成专业测评（仅供软件测试）/ })).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: /心绪观察练习/ })).toHaveAttribute('href', '/tests/sample-exploration')
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: '不存在' } })
  expect(screen.getByText(/没有找到/)).toBeVisible()
})

it('combines kind, topic, duration, and search filters, then resets the catalog', () => {
  const emotional = { ...exploration, slug: 'emotional', title: '两分钟情绪观察', category: '情绪状态' as const, estimatedMinutes: 2 }
  const personality = { ...exploration, slug: 'personality', title: '四分钟人格探索', category: '人格探索' as const, estimatedMinutes: 4 }
  const work = { ...syntheticProfessional, slug: 'work', title: '七分钟职场压力观察', category: '压力与职场' as const, estimatedMinutes: 7 }

  render(<TestCatalog assessments={[emotional, personality, work]} />)

  const topics = screen.getByRole('group', { name: '主题' })
  for (const topic of ['情绪状态', '人格探索', '亲密关系', '压力与职场', '成长与选择']) {
    expect(within(topics).getByRole('button', { name: topic })).toBeVisible()
  }

  fireEvent.click(screen.getByRole('tab', { name: '专业自测' }))
  fireEvent.click(within(topics).getByRole('button', { name: '压力与职场' }))
  fireEvent.change(screen.getByRole('combobox', { name: '时长' }), { target: { value: 'long' } })
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: '职场' } })

  expect(screen.getByRole('link', { name: /七分钟职场压力观察/ })).toHaveAttribute('href', '/tests/work')
  expect(screen.queryByRole('link', { name: /两分钟情绪观察/ })).not.toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /四分钟人格探索/ })).not.toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: '重置筛选' }))

  expect(screen.getByRole('tab', { name: '全部测试' })).toHaveAttribute('aria-selected', 'true')
  expect(within(topics).getByRole('button', { name: '全部主题' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('combobox', { name: '时长' })).toHaveValue('all')
  expect(screen.getByRole('searchbox')).toHaveValue('')
  expect(screen.getAllByRole('link', { name: /两分钟情绪观察|四分钟人格探索|七分钟职场压力观察/ })).toHaveLength(3)
})

it('offers an honest empty state and clears only assessment records, including retired tests', () => {
  saveLocalProgress('retired', { answers: { q1: 1 } })
  localStorage.setItem('unrelated', 'keep')
  render(<TestCatalog assessments={[]} />)
  expect(screen.getByText(/测评正在准备中/)).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: '清除全部本地测评记录' }))
  expect(loadLocalProgress('retired')).toBeNull()
  expect(localStorage.getItem('unrelated')).toBe('keep')
})

it('shows saved local progress beside its stable direct link', () => {
  saveLocalProgress(exploration.slug, { answers: { q1: 0 } })
  render(<TestCatalog assessments={[exploration]} />)
  expect(screen.getByText('本机已答 1 / 2 题')).toBeVisible()
})
