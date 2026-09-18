import type { ReactNode } from 'react'
import Link from 'next/link'
import { CompanionLink } from '@/components/brand/companion-link'
import { SoftCompanion } from '@/components/companion/soft-companion'
import type { EmotionKey, EmotionTheme } from '@/lib/emotions'

export function Hero({ emotion, theme, children }: { emotion?: EmotionKey; theme: EmotionTheme; children: ReactNode }) {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="site-container hero-grid">
        <div className="hero-copy-block">
          <p className="section-kicker">彩色心绪，皆有回响</p>
          <h1 id="home-title">让心绪有颜色，让陪伴有回响。</h1>
          <p className="hero-description">Colorloops 彩绪是一处可以慢一点、说一点，或只是安静待一会儿的地方。</p>
          <div className="hero-actions" aria-label="开始探索">
            <CompanionLink className="button button-primary">和 AI 伙伴聊聊</CompanionLink>
            <Link href="/tests" className="button button-secondary">测测此刻的心情</Link>
          </div>
          {children}
          <p className="emotion-recommendation" data-testid="emotion-recommendation">{theme.recommendation}</p>
        </div>
        <div className="hero-companion-wrap">
          <SoftCompanion emotion={emotion} theme={theme} />
          <p className="companion-note">不用准备好再来，今天的样子也可以被接住。</p>
        </div>
      </div>
    </section>
  )
}
