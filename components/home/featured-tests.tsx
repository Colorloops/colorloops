import Link from 'next/link'
import { assessmentRegistry } from '@/lib/assessments/registry'

export function FeaturedTests() {
  const featuredAssessments = assessmentRegistry.filter((entry) => entry.release !== 'blocked').slice(0, 2)

  return (
    <section className="home-section featured-section" aria-labelledby="featured-tests-title">
      <div className="site-container featured-head">
        <div><p className="section-kicker">一点自我探索</p><h2 id="featured-tests-title">给最近的心绪，一面不着急评判的镜子。</h2></div>
        <Link href="/tests" className="text-link">查看全部测试 <span aria-hidden="true">→</span></Link>
      </div>
      <div className="site-container mini-card-grid">
        {featuredAssessments.map((assessment) => (
          <article className="mini-card" key={assessment.slug}>
            <p>{assessment.kind === 'exploration' ? '彩绪探索' : '专业自测'}</p>
            <h3><Link href={`/tests/${assessment.slug}`}>{assessment.title}</Link></h3>
            <span>{assessment.description}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
