import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SiteShell } from '@/components/brand/site-shell'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: '关于彩绪',
  description: '了解 Colorloops 彩绪的品牌故事、使用边界与隐私原则。',
}

const LOGO_IDEAS = [
  { title: '颜色', detail: '感受没有标准答案，每种心绪都可以被看见。' },
  { title: '循环', detail: '心绪会流动、反复，也会在新的时刻里发生变化。' },
  { title: '中心点', detail: '外界很吵的时候，仍有一个可以慢慢回去的自己。' },
] as const

export default function AboutPage() {
  return (
    <SiteShell>
      <main className="about-page">
        <header className="about-hero">
          <div className="site-container about-hero-grid">
            <div>
              <p className="section-kicker">关于我们</p>
              <h1>关于 Colorloops 彩绪</h1>
              <p className="about-lede">我们想做一个年轻、亲近的情绪生活空间：你可以说说此刻的感受，做一次不代替诊断的自我了解，或安静地读完一篇文字。</p>
              <p className="brand-tagline">彩色心绪，皆有回响</p>
            </div>
            <div className="about-logo-stage" aria-label="Colorloops 彩绪品牌标志">
              <Image src="/assets/colorloops.svg" width={240} height={240} alt="" priority />
            </div>
          </div>
        </header>

        <section className="about-section" aria-labelledby="logo-story-title">
          <div className="site-container">
            <p className="section-kicker">品牌故事</p>
            <h2 id="logo-story-title">把情绪的流动，放进一个有中心的循环。</h2>
            <div className="logo-idea-grid">
              {LOGO_IDEAS.map((idea) => (
                <article key={idea.title}>
                  <span aria-hidden="true" />
                  <h3>{idea.title}</h3>
                  <p>{idea.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section companion-about-section" aria-labelledby="companion-about-title">
          <div className="site-container about-split">
            <div>
              <p className="section-kicker">AI 情绪伙伴</p>
              <h2 id="companion-about-title">它是一个温和的数字伙伴，不是真人或治疗师。</h2>
            </div>
            <div className="about-prose">
              <p>柔光伙伴会用倾听、复述和温和的提问，帮你梳理当下的感受与下一步。它不会自称为真实关系的替代，也不对你做医学或心理诊断。</p>
              <p>AI 情绪陪伴不替代心理咨询、精神科诊疗或紧急服务。如果你的困扰持续影响生活，请考虑向合格的专业人员寻求支持。</p>
            </div>
          </div>
        </section>

        <section className="about-section assessment-boundary-section" aria-labelledby="assessment-boundary-title">
          <div className="site-container">
            <p className="section-kicker">使用边界</p>
            <h2 id="assessment-boundary-title">两种自我了解，不同的使用方式</h2>
            <div className="assessment-boundary-grid" aria-label="专业自测与彩绪探索的区别">
              <article>
                <p className="boundary-kind">有来源与计分说明</p>
                <h3>专业自测</h3>
                <p>用经过来源、权利与中文版本审查的量表，帮助你做自我了解或筛查。结果不是临床诊断，也不应单独用来决定治疗。</p>
              </article>
              <article>
                <p className="boundary-kind">Colorloops 原创</p>
                <h3>彩绪探索</h3>
                <p>用原创题目和叙事结果，为你提供一个观察当下的角度。它是趣味性自我探索，不宣称具有临床或标准化效力。</p>
              </article>
            </div>
            <Link href="/tests" className="text-link">了解心理测试库 <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="about-section privacy-section" aria-labelledby="privacy-title">
          <div className="site-container about-split">
            <div>
              <p className="section-kicker">隐私与数据</p>
              <h2 id="privacy-title">少收集，说清楚，让选择权留在你手里。</h2>
            </div>
            <ul className="principle-list">
              <li><strong>本地优先</strong><span>自测进度与结果默认保存在当前设备，不默认上传逐题答案。</span></li>
              <li><strong>可以清除</strong><span>你可以查看已保存的内容，并随时清除本地记录。</span></li>
              <li><strong>主动同意</strong><span>未来如果提供账号同步，也会在你明确选择后才进行。</span></li>
            </ul>
          </div>
        </section>

        <section className="about-section urgent-help-section" aria-labelledby="urgent-help-title">
          <div className="site-container urgent-help-inner">
            <p className="section-kicker">紧急与专业支持</p>
            <h2 id="urgent-help-title">有些时刻，请优先寻求真实世界的帮助</h2>
            <p>如果你或身边的人正处于即刻危险、有伤害自己或他人的可能，请立即联系当地紧急服务，前往最近的急诊，或请一位可信任的人留在身边。不要等待 AI 回复。</p>
          </div>
        </section>

        <section className="about-section contact-section" aria-labelledby="contact-title">
          <div className="site-container contact-grid">
            <div>
              <p className="section-kicker">反馈与合作</p>
              <h2 id="contact-title">如果你愿意，让我们知道什么更有用。</h2>
              <p>内容反馈、可访问性建议与品牌合作，都可以通过邮件联系我们。</p>
              <a href="mailto:hello@colorloops.com" className="button button-primary">联系 Colorloops</a>
            </div>
            <aside className="creator-links" aria-labelledby="creator-links-title">
              <h3 id="creator-links-title">关于创造者</h3>
              <p>品牌站不展开个人履历。如需了解专业背景，可从下方外部入口查看。</p>
              <a href="https://github.com/colorloops" target="_blank" rel="noreferrer">访问创造者页面 <span aria-hidden="true">↗</span></a>
              <a href="/assets/raina-li-resume.pdf" target="_blank" rel="noreferrer">查看创造者简历 <span aria-hidden="true">↗</span></a>
            </aside>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
