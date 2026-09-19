import { render, screen } from '@testing-library/react'
import { exploration, syntheticProfessional } from '../fixtures/assessment'

vi.mock('@/lib/assessments/registry', () => ({ assessmentRegistry: [exploration, syntheticProfessional, { ...exploration, slug: 'blocked', release: 'blocked' }] }))

import TestsPage from '@/app/tests/page'
import TestPage, { getStaticAssessmentParams, generateMetadata, generateStaticParams } from '@/app/tests/[slug]/page'

it('provides a non-assessment static fallback when no assessments are released', () => {
  expect(getStaticAssessmentParams([])).toEqual([{ slug: '__no-published-assessments__' }])
})

it('publishes only released routes with stable canonical and anonymous metadata', async () => {
  expect(generateStaticParams()).toEqual([{ slug: 'sample-exploration' }, { slug: 'sample-professional' }])
  const meta = await generateMetadata({ params: Promise.resolve({ slug: 'sample-professional' }) })
  expect(meta.alternates?.canonical).toBe('/tests/sample-professional')
  expect(meta.openGraph).toMatchObject({ url: '/tests/sample-professional', title: syntheticProfessional.share.title })
  expect(JSON.stringify(meta)).not.toContain('gentle')
})

it('resolves catalog links to real detail pages with consent', async () => {
  const catalog = render(<TestsPage />)
  expect(screen.getByRole('link', { name: /心绪观察练习/ })).toHaveAttribute('href', '/tests/sample-exploration')
  catalog.unmount()
  render(await TestPage({ params: Promise.resolve({ slug: 'sample-exploration' }) }))
  expect(screen.getByRole('heading', { name: exploration.title })).toBeVisible()
  expect(screen.getByRole('checkbox')).toBeVisible()
})
