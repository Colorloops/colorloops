import Link from 'next/link'
import type { JournalEntry } from '@/content/journal'

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export function ArticleLayout({ entry }: { entry: JournalEntry }) {
  return (
    <main className="journal-article">
      <article>
        <header className="journal-article-hero">
          <div className="article-narrow">
            <Link href="/journal" className="back-link"><span aria-hidden="true">←</span> 回到心绪杂志</Link>
            <p className="section-kicker">{entry.category}</p>
            <h1>{entry.title}</h1>
            <p className="journal-article-dek">{entry.dek}</p>
            <div className="journal-article-meta">
              <time dateTime={entry.publishedAt}>{dateFormatter.format(new Date(`${entry.publishedAt}T00:00:00Z`))}</time>
              <span aria-hidden="true">·</span>
              <span>{entry.readingMinutes} 分钟阅读</span>
            </div>
          </div>
        </header>
        <div className="article-narrow journal-article-body">
          {entry.body.map((section, index) => (
            <section key={`${entry.slug}-${index}`}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.prompt && <aside aria-label="留给自己的提问"><strong>留给自己</strong><p>{section.prompt}</p></aside>}
            </section>
          ))}
          <div className="article-boundary">
            <strong>阅读说明</strong>
            <p>这篇内容用于情绪与自我探索，不构成临床诊断或个体化治疗建议。</p>
          </div>
          <Link href="/journal" className="button button-secondary">继续翻阅心绪杂志</Link>
        </div>
      </article>
    </main>
  )
}
