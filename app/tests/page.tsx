import type { Metadata } from 'next'
import { SiteShell } from '@/components/brand/site-shell'
import { TestCatalog } from '@/components/tests/test-catalog'
import { assessmentRegistry } from '@/lib/assessments/registry'
import './tests.css'

export const metadata: Metadata = { title: '心理测试', description: '通过专业自测与彩绪探索，温柔地观察自己。无需登录，答题记录仅保存在本机。', alternates: { canonical: '/tests' } }

export default function TestsPage() {
  return <SiteShell><main className="tests-page site-container"><header className="tests-hero"><p className="section-kicker">Colorloops · 自我探索</p><h1>给此刻的自己，一点了解。</h1><p>有些问题，适合认真观察；有些心绪，可以轻轻探索。结果是一个认识自己的起点，不是定义你的标签。</p></header><TestCatalog assessments={assessmentRegistry} /></main></SiteShell>
}
