import type { Metadata } from 'next'
import { SiteShell } from '@/components/brand/site-shell'
import { JournalCard } from '@/components/journal/journal-card'
import { journalCategories, journalEntries } from '@/content/journal'
import { BRAND_SHARE_IMAGE } from '@/lib/share-metadata'

export const metadata: Metadata = {
  alternates: { canonical: '/journal' },
  title: '心绪杂志',
  description: '用慢一点的文字，认识情绪、关系、选择与自己。',
  openGraph: {
    title: '心绪杂志 · Colorloops 彩绪',
    description: '给那些不想被催着解决的时刻，几篇慢慢读的文字。',
    images: [{ url: BRAND_SHARE_IMAGE, width: 1200, height: 630, alt: 'Colorloops 彩绪 · 心绪杂志' }],
  },
  twitter: { card: 'summary_large_image', images: [BRAND_SHARE_IMAGE] },
}

export default function JournalPage() {
  const [featuredEntry, ...moreEntries] = journalEntries

  return (
    <SiteShell>
      <main className="journal-page">
        <header className="journal-index-hero">
          <div className="site-container journal-index-intro">
            <p className="section-kicker">Colorloops Editorial</p>
            <h1>心绪杂志</h1>
            <p>这里不会催你快点想通。我们用几分钟，一起看清一个感受、一段关系，或一个正在长出来的选择。</p>
            <ul className="journal-category-list" aria-label="心绪杂志栏目">
              {journalCategories.map((category) => <li key={category}>{category}</li>)}
            </ul>
          </div>
        </header>
        <section className="journal-editorial-section" aria-labelledby="editors-pick-title">
          <div className="site-container">
            <p className="section-kicker">编辑精选</p>
            <h2 id="editors-pick-title">从一个对当下有用的问题开始。</h2>
            <JournalCard entry={featuredEntry} featured />
          </div>
        </section>
        <section className="journal-editorial-section journal-all-section" aria-labelledby="all-journal-title">
          <div className="site-container">
            <p className="section-kicker">继续翻阅</p>
            <h2 id="all-journal-title">不用按顺序，只选最贴近你此刻的一篇。</h2>
            <div className="journal-index-grid">
              {moreEntries.map((entry) => <JournalCard entry={entry} key={entry.slug} />)}
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
