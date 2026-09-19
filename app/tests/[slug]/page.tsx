import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteShell } from '@/components/brand/site-shell'
import { AssessmentRunner } from '@/components/tests/assessment-runner'
import { assessmentRegistry } from '@/lib/assessments/registry'
import { getStaticAssessmentParams } from './assessment-params'
import '../tests.css'

interface Props { params: Promise<{ slug: string }> }
export const dynamicParams = false
function getAssessment(slug: string) { return assessmentRegistry.find((entry) => entry.slug === slug && entry.release !== 'blocked') }
export { getStaticAssessmentParams }

export function generateStaticParams() { return getStaticAssessmentParams() }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const assessment = getAssessment(slug)
  if (!assessment) return { robots: { index: false, follow: false } }
  const url = `/tests/${assessment.slug}`
  return { title: assessment.title, description: assessment.share.description, alternates: { canonical: url }, openGraph: { title: assessment.share.title, description: assessment.share.description, type: 'website', url, images: [{ url: `${url}/opengraph-image`, width: 1200, height: 630, alt: 'Colorloops 彩绪 · 自我观察，不是诊断' }] }, twitter: { card: 'summary_large_image', title: assessment.share.title, description: assessment.share.description } }
}

export default async function AssessmentPage({ params }: Props) {
  const { slug } = await params
  const assessment = getAssessment(slug)
  if (!assessment) notFound()
  return <SiteShell><main className="assessment-page site-container"><Link className="text-link" href="/tests">← 全部测试</Link><header className="assessment-header"><p className="section-kicker">{assessment.kind === 'exploration' ? '彩绪探索 · 自我观察' : '专业自测 · 筛查参考'}</p><h1>{assessment.title}</h1></header><AssessmentRunner assessment={assessment} /></main></SiteShell>
}
