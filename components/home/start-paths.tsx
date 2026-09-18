import Link from 'next/link'
import { CompanionLink } from '@/components/brand/companion-link'

export function StartPaths() {
  return (
    <section className="home-section start-paths" aria-labelledby="start-paths-title">
      <div className="site-container">
        <p className="section-kicker">从你舒服的方式开始</p>
        <h2 id="start-paths-title">今天想怎样靠近自己？</h2>
        <div className="start-path-grid">
          <article className="start-path start-path-primary">
            <span className="path-icon" aria-hidden="true">✦</span><h3>聊一聊</h3>
            <p>不用组织语言。让 AI 伙伴陪你从一句不完整的话开始。</p>
            <CompanionLink className="path-link">从一句话开始</CompanionLink>
          </article>
          <article className="start-path">
            <span className="path-icon" aria-hidden="true">◌</span><h3>测一测</h3>
            <p>用几个轻量问题，整理这段时间的节奏和感受。</p>
            <Link href="/tests" className="path-link">看看此刻的心情</Link>
          </article>
          <article className="start-path">
            <span className="path-icon" aria-hidden="true">⌁</span><h3>读一读</h3>
            <p>给说不清的时刻，一点可以慢慢读完的陪伴。</p>
            <Link href="/journal" className="path-link">翻开心绪杂志</Link>
          </article>
        </div>
      </div>
    </section>
  )
}
