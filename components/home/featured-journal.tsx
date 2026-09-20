import Link from 'next/link'
import { journalEntries } from '@/content/journal'

export function FeaturedJournal() {
  const featuredEntries = journalEntries.slice(0, 3)

  return (
    <section className="home-section journal-preview" aria-labelledby="featured-journal-title">
      <div className="site-container featured-head">
        <div><p className="section-kicker">心绪杂志</p><h2 id="featured-journal-title">给那些不想被催着解决的时刻，几篇慢慢读的文字。</h2></div>
        <Link href="/journal" className="text-link">看全部文章 <span aria-hidden="true">→</span></Link>
      </div>
      <div className="site-container journal-cards">
        {featuredEntries.map((entry) => (
          <article key={entry.slug}>
            <span>{entry.category}</span>
            <h3><Link href={`/journal/${entry.slug}`}>{entry.title}</Link></h3>
            <p>{entry.dek}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
