import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteShell } from '@/components/brand/site-shell'
import { ArticleLayout } from '@/components/journal/article-layout'
import { getJournalEntry, journalEntries } from '@/content/journal'

interface JournalDetailPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return journalEntries.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: JournalDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getJournalEntry(slug)

  if (!entry) return {}

  return {
    alternates: { canonical: `/journal/${entry.slug}` },
    title: entry.title,
    description: entry.dek,
    openGraph: {
      title: `${entry.title} · Colorloops 彩绪`,
      description: entry.dek,
      type: 'article',
      publishedTime: entry.publishedAt,
      images: [entry.shareImage],
    },
  }
}

export default async function JournalDetailPage({ params }: JournalDetailPageProps) {
  const { slug } = await params
  const entry = getJournalEntry(slug)

  if (!entry) notFound()

  return (
    <SiteShell>
      <ArticleLayout entry={entry} />
    </SiteShell>
  )
}
