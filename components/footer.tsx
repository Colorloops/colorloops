import Link from 'next/link'
import { BrandLogo } from '@/components/brand/brand-logo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-brand">
          <BrandLogo markOnly />
          <p className="footer-tagline">彩色心绪，皆有回响</p>
        </div>
        <p className="footer-boundary">AI 陪伴与心理自测帮助你了解自己，不替代专业诊断、治疗或紧急服务。</p>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Colorloops 彩绪</small>
          <Link href="/about">了解彩绪与使用边界</Link>
        </div>
      </div>
    </footer>
  )
}
