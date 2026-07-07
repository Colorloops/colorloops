import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { ClickSpark } from '@/components/click-spark'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Colorloops / 彩色循环 — AI 产品创造者',
  description:
    'Colorloops 彩色循环是一个独立创作者品牌，专注于 AI 产品构建、陪伴推荐、教育与职业引导。',
  keywords: ['AI产品', '独立创造者', 'Colorloops', '彩色循环', '作品集', 'AI电子伴侣'],
  authors: [{ name: 'Colorloops 彩色循环' }],
  openGraph: {
    title: 'Colorloops / 彩色循环 — AI 产品创造者',
    description: 'AI product builder · 独立创造者 · 作品集',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080810',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      style={{ backgroundColor: '#080810' }}
    >
      <body className="antialiased">
        <ClickSpark>{children}</ClickSpark>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
