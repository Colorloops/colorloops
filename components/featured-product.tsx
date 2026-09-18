import { CompanionLink } from '@/components/brand/companion-link'

export function FeaturedProduct() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="site-container final-cta-inner">
        <p className="section-kicker">给今天留一点空间</p>
        <h2 id="final-cta-title">不必立刻变好。先从被好好听见开始。</h2>
        <p>和 AI 伙伴说说此刻的感受，或把这份轻轻的好奇带去探索更多内容。</p>
        <CompanionLink className="button button-primary">开始一段陪伴</CompanionLink>
      </div>
    </section>
  )
}
