import type { ReactNode } from 'react'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#site-content">跳至正文</a>
      <Nav />
      <div id="site-content" className="site-content" tabIndex={-1}>{children}</div>
      <Footer />
    </div>
  )
}
