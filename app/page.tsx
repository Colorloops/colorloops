'use client'

import { useState, type CSSProperties } from 'react'
import { SiteShell } from '@/components/brand/site-shell'
import { CompanionStory } from '@/components/home/companion-story'
import { EmotionPicker } from '@/components/home/emotion-picker'
import { FeaturedJournal } from '@/components/home/featured-journal'
import { FeaturedTests } from '@/components/home/featured-tests'
import { StartPaths } from '@/components/home/start-paths'
import { FeaturedProduct } from '@/components/featured-product'
import { Hero } from '@/components/hero'
import { getEmotionTheme, type EmotionKey } from '@/lib/emotions'

const TOPICS = [
  ['总在反复想一件事', '把脑内的循环写下来，先和自己站在同一边。'],
  ['很孤独却不知道找谁说', '不必把感受讲得完整，也可以从一句话开始。'],
  ['对未来没有方向', '把遥远的问题缩小成今天能照顾的一步。'],
]

export default function HomePage() {
  const [emotion, setEmotion] = useState<EmotionKey | undefined>()
  const theme = getEmotionTheme(emotion)

  return (
    <SiteShell>
      <main
        className="home-experience"
        data-testid="home-experience"
        data-emotion={emotion ?? 'default'}
        style={{ '--emotion-accent': theme.accent, '--emotion-soft': theme.soft } as CSSProperties}
      >
        <Hero emotion={emotion} theme={theme}>
          <EmotionPicker value={emotion} onChange={setEmotion} onSkip={() => setEmotion(undefined)} />
        </Hero>
        <StartPaths />
        <CompanionStory emotion={emotion} theme={theme} />
        <section className="home-section topic-section" aria-labelledby="emotion-topics-title">
          <div className="site-container">
            <p className="section-kicker">把感受放在这里</p>
            <h2 id="emotion-topics-title">不急着给自己下结论，先看看此刻最需要什么。</h2>
            <div className="topic-grid">
              {TOPICS.map(([title, description]) => (
                <article className="topic-card" key={title}>
                  <span aria-hidden="true" className="topic-orb" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <FeaturedTests />
        <FeaturedJournal />
        <section className="home-section safety-summary" aria-labelledby="safety-title">
          <div className="site-container safety-inner">
            <div>
              <p className="section-kicker">温柔，也有边界</p>
              <h2 id="safety-title">陪伴和自测，都是为了更了解自己。</h2>
            </div>
            <p>它们不替代专业诊断、治疗或紧急服务。如果你正感到难以独自应对，请优先联系身边可信任的人、专业机构或当地紧急资源。</p>
          </div>
        </section>
        <FeaturedProduct />
      </main>
    </SiteShell>
  )
}
