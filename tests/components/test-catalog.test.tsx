import { fireEvent, render, screen } from '@testing-library/react'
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
