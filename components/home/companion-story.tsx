import { CompanionLink } from '@/components/brand/companion-link'
import { SoftCompanion } from '@/components/companion/soft-companion'
import type { EmotionKey, EmotionTheme } from '@/lib/emotions'

export function CompanionStory({ emotion, theme }: { emotion?: EmotionKey; theme: EmotionTheme }) {
  return (
    <section className="home-section companion-story" aria-labelledby="companion-story-title">
      <div className="site-container companion-story-grid">
        <SoftCompanion emotion={emotion} theme={theme} compact />
        <div>
          <p className="section-kicker">一个会安静等你的伙伴</p>
          <h2 id="companion-story-title">它会陪你把一句话，慢慢变成你能理解的心事。</h2>
          <div className="story-lines" aria-label="陪伴方式示例">
            <p><span>你</span> 我好像一直在撑着，但不知道在撑什么。</p>
            <p><span>彩绪</span> 听起来真的很累。要不要先一起找找，最近哪件事最占你的力气？</p>
          </div>
          <p className="story-copy">它会记住你愿意分享的重要信息，在你想靠近时回应，也在你需要安静时留出空间。</p>
          <CompanionLink className="button button-secondary">和伙伴说说</CompanionLink>
        </div>
        <section className="phase-two-placeholder" aria-label="未来的 10 次轻体验">
          <span>第二阶段</span><h3>未来的 10 次轻体验</h3>
          <p>官网内的轻量对话位置已预留，目前尚未开放。</p><strong>尚未开放</strong>
        </section>
      </div>
    </section>
  )
}
