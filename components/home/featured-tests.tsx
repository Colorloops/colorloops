import Link from 'next/link'

export function FeaturedTests() {
  return (
    <section className="home-section featured-section" aria-labelledby="featured-tests-title">
      <div className="site-container featured-head">
        <div><p className="section-kicker">一点自我探索</p><h2 id="featured-tests-title">给最近的心绪，一面不着急评判的镜子。</h2></div>
        <Link href="/tests" className="text-link">查看全部测试 <span aria-hidden="true">→</span></Link>
      </div>
      <div className="site-container mini-card-grid">
        <article className="mini-card"><p>彩绪探索</p><h3>你的社交电量还剩多少？</h3><span>用几分钟，看看自己想靠近还是想充电。</span></article>
        <article className="mini-card"><p>彩绪探索</p><h3>你最近的心绪天气是什么？</h3><span>不是结论，只是一次温柔的自我观察。</span></article>
      </div>
    </section>
  )
}
