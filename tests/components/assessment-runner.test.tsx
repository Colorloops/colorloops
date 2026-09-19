import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { AssessmentRunner } from '@/components/tests/assessment-runner'
import { loadLocalProgress, saveLocalProgress } from '@/lib/assessments/storage'
import { exploration, syntheticProfessional } from '../fixtures/assessment'

beforeEach(() => localStorage.clear())

function start() {
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: '开始测试' }))
}

function finish() {
  start()
  fireEvent.click(screen.getByRole('radio', { name: '有时' }))
  fireEvent.click(screen.getByRole('button', { name: '下一题' }))
  fireEvent.click(screen.getByRole('radio', { name: '经常' }))
  fireEvent.click(screen.getByRole('button', { name: '查看结果' }))
}

it('requires consent and an answer, permits back navigation, scores and clears locally', () => {
  render(<AssessmentRunner assessment={exploration} />)
  expect(screen.getByRole('button', { name: '开始测试' })).toBeDisabled()
  start()
  expect(screen.getByRole('button', { name: '下一题' })).toBeDisabled()
  fireEvent.click(screen.getByRole('radio', { name: '有时' }))
  expect(loadLocalProgress(exploration.slug)?.answers).toEqual({ q1: 0 })
  fireEvent.click(screen.getByRole('button', { name: '下一题' }))
  expect(screen.getByText('已答 1 / 2 题')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: '上一题' }))
  expect(screen.getByRole('radio', { name: '有时' })).toBeChecked()
  fireEvent.click(screen.getByRole('button', { name: '下一题' }))
  fireEvent.click(screen.getByRole('radio', { name: '经常' }))
  fireEvent.click(screen.getByRole('button', { name: '查看结果' }))
  expect(screen.getByRole('heading', { name: '给自己一点空间' })).toBeVisible()
  expect(screen.getByRole('region', { name: '匿名探索分享卡' })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: '清除本次本地记录' }))
  expect(loadLocalProgress(exploration.slug)).toBeNull()
  expect(screen.getByRole('button', { name: '开始测试' })).toBeDisabled()
})

it('moves focus to the active question and then the result heading', async () => {
  render(<AssessmentRunner assessment={exploration} />)
  start()
  await waitFor(() => expect(screen.getByRole('group', { name: '今天想放慢一点吗？' })).toHaveFocus())
  fireEvent.click(screen.getByRole('radio', { name: '有时' }))
  fireEvent.click(screen.getByRole('button', { name: '下一题' }))
  await waitFor(() => expect(screen.getByRole('group', { name: '今天想留一点空间吗？' })).toHaveFocus())
  fireEvent.click(screen.getByRole('radio', { name: '经常' }))
  fireEvent.click(screen.getByRole('button', { name: '查看结果' }))
  await waitFor(() => expect(screen.getByRole('heading', { name: '给自己一点空间' })).toHaveFocus())
})

it('resumes a saved answer after consent and restarts without stale answers', () => {
  saveLocalProgress(exploration.slug, { answers: { q1: 0 } })
  render(<AssessmentRunner assessment={exploration} />)
  expect(screen.getByText(/发现本机记录/)).toBeVisible()
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: '继续测试' }))
  expect(screen.getByRole('group', { name: '今天想留一点空间吗？' })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: '重新开始' }))
  expect(loadLocalProgress(exploration.slug)).toBeNull()
  start()
  expect(screen.getByRole('radio', { name: '有时' })).not.toBeChecked()
})

it('excludes invalid stored answers when an assessment changes', () => {
  saveLocalProgress(exploration.slug, { answers: { q1: 99, removed: 1 } })
  render(<AssessmentRunner assessment={exploration} />)
  start()
  expect(screen.getByRole('button', { name: '下一题' })).toBeDisabled()
})

it('shows professional results without an exploration share card or answers in the URL', () => {
  render(<AssessmentRunner assessment={syntheticProfessional} />)
  finish()
  expect(screen.queryByRole('region', { name: '匿名探索分享卡' })).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: '分享测试链接' })).toHaveAttribute('href', '/tests/sample-professional')
  expect(screen.getByText(/不能替代专业诊断/)).toBeVisible()
})

it('keeps answering possible when storage is unavailable and reports persistence failure', () => {
  const fail = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('unavailable') })
  render(<AssessmentRunner assessment={exploration} />)
  finish()
  expect(screen.getByRole('heading', { name: '给自己一点空间' })).toBeVisible()
  expect(screen.getByRole('status')).toHaveTextContent('无法保存')
  fail.mockRestore()
})
