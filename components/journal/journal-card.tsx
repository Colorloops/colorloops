import Link from 'next/link'
import type { JournalEntry } from '@/content/journal'

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export function JournalCard({ entry, featured = false }: { entry: JournalEntry; featured?: boolean }) {
  return (
    <article className={`journal-card${featured ? ' journal-card-featured' : ''}`}>
      <div className="journal-card-meta">
        <span>{entry.category}</span>
        <span aria-hidden="true">·</span>
        <span>{entry.readingMinutes} 分钟阅读</span>
      </div>
      <h2><Link href={`/journal/${entry.slug}`}>{entry.title}</Link></h2>
      <p>{entry.dek}</p>
      <div className="journal-card-foot">
        <time dateTime={entry.publishedAt}>{dateFormatter.format(new Date(`${entry.publishedAt}T00:00:00Z`))}</time>
        <Link href={`/journal/${entry.slug}`} aria-label={`阅读《${entry.title}》`}>慢慢读 <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  )
}
