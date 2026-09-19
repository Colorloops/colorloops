import { fireEvent, render, screen, within } from '@testing-library/react'
import { SafetyNotice } from '@/components/tests/safety-notice'
import { AssessmentRunner } from '@/components/tests/assessment-runner'
import { TestCatalog } from '@/components/tests/test-catalog'
import { assessmentRegistry } from '@/lib/assessments/registry'
import { saveLocalProgress } from '@/lib/assessments/storage'
import { safetyAssessment } from '../fixtures/safety-assessment'

beforeEach(() => localStorage.clear())

it('keeps all five blocked professional scales out of the public catalog', () => {
  render(<TestCatalog assessments={assessmentRegistry} />)
  fireEvent.click(screen.getByRole('tab', { name: '专业自测' }))
  expect(screen.queryAllByRole('link')).toHaveLength(0)
  for (const slug of ['phq-9', 'gad-7', 'rses', 'asrs-6', 'pbi']) {
    expect(document.querySelector(`a[href="/tests/${slug}"]`)).toBeNull()
  }
})

it.each(['urgent', 'elevated'] as const)('renders %s help with an accessible live region and directly usable resources', (level) => {
  render(<SafetyNotice outcome={{ level, message: '合成支持提示', resources: [{ label: '支持说明', href: '/support' }] }} />)
  const notice = screen.getByRole(level === 'urgent' ? 'alert' : 'status')
  expect(notice).toBeVisible()
  expect(notice).toHaveAttribute('aria-atomic', 'true')
  expect(notice).toHaveAccessibleName()
  expect(within(notice).getByText('合成支持提示')).toBeVisible()
  expect(within(notice).getByRole('link', { name: '支持说明' })).toHaveAttribute('href', '/support')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('does not present a standard outcome as a safety clearance', () => {
  const { container } = render(<SafetyNotice outcome={{ level: 'standard', message: '普通边界说明', resources: [] }} />)
  expect(container).toBeEmptyDOMElement()
})

it('shows urgent help as soon as an answer matches, before completion, and keeps it before recommendations', () => {
  render(<AssessmentRunner assessment={safetyAssessment} />)
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: '开始测试' }))
  fireEvent.click(screen.getByRole('radio', { name: '经常' }))
  expect(screen.getByRole('alert')).toHaveTextContent('合成紧急提示')
  expect(screen.getByText('已答 1 / 2 题')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: '下一题' }))
  fireEvent.click(screen.getByRole('radio', { name: '经常' }))
  fireEvent.click(screen.getByRole('button', { name: '查看结果' }))
  const notice = screen.getByRole('alert')
  expect(notice.compareDocumentPosition(screen.getByText('留几分钟休息。')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  expect(within(notice).getByRole('link', { name: '查看紧急支持说明' })).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: '重新开始' }))
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('evaluates resumed partial answers immediately after consent', () => {
  saveLocalProgress(safetyAssessment.slug, { answers: { q1: 1 } })
  render(<AssessmentRunner assessment={safetyAssessment} />)
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: '继续测试' }))
  expect(screen.getByRole('alert')).toHaveTextContent('合成紧急提示')
})

it('updates an elevated notice immediately when the triggering answer changes', () => {
  render(<AssessmentRunner assessment={safetyAssessment} />)
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByRole('button', { name: '开始测试' }))
  fireEvent.click(screen.getByRole('radio', { name: '有时' }))
  fireEvent.click(screen.getByRole('button', { name: '下一题' }))
  fireEvent.click(screen.getByRole('radio', { name: '经常' }))
  expect(screen.getByText('合成关注提示')).toBeVisible()
  fireEvent.click(screen.getByRole('radio', { name: '有时' }))
  expect(screen.queryByText('合成关注提示')).not.toBeInTheDocument()
})
