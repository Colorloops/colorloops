import { ImageResponse } from 'next/og'
import { notFound } from 'next/navigation'
import { assessmentRegistry } from '@/lib/assessments/registry'
import { getStaticAssessmentParams } from './assessment-params'

export const alt = 'Colorloops · Self-reflection, not a diagnosis'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const dynamic = 'force-static'

export function generateStaticParams() { return getStaticAssessmentParams() }

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const assessment = assessmentRegistry.find((entry) => entry.slug === slug && entry.release !== 'blocked')
  if (!assessment) notFound()
  // Generic English text avoids a network font dependency and never includes a result.
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '90px', width: '100%', height: '100%', background: 'linear-gradient(125deg, #FFF9F2, #F7B2D9 65%, #9B8CFF)', color: '#30283F' }}><div style={{ fontSize: 34 }}>COLORLOOPS</div><div style={{ fontSize: 78, marginTop: 36 }}>A moment for yourself.</div><div style={{ fontSize: 30, marginTop: 42 }}>{assessment.kind === 'exploration' ? 'Self-discovery, at your own pace.' : 'Self-reflection. Not a diagnosis.'}</div></div>, size)
}
