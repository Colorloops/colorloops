import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { getSiteOrigin } from '@/lib/site-origin'
import { BRAND_SHARE_IMAGE } from '@/lib/share-metadata'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: getSiteOrigin(),
  alternates: { canonical: '/' },
  title: {
    default: 'Colorloops 彩绪 · 让心绪有颜色，让陪伴有回响。',
    template: '%s · Colorloops 彩绪',
  },
  description: '一个充满色彩的情绪生活空间。与 AI 伙伴聊聊，通过心理自测与心绪杂志，更了解此刻的自己。',
  openGraph: {
    title: 'Colorloops 彩绪',
    description: '让心绪有颜色，让陪伴有回响。',
    type: 'website',
    locale: 'zh_CN',
    images: [{ url: BRAND_SHARE_IMAGE, width: 1200, height: 630, alt: 'Colorloops 彩绪 · 让心绪有颜色，让陪伴有回响。' }],
  },
  twitter: { card: 'summary_large_image', images: [BRAND_SHARE_IMAGE] },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFF9F2',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth">
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
