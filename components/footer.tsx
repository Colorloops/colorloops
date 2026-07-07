const YEAR = 2026

const NAV_GROUPS = [
  {
    title: '导航',
    links: [
      { label: '品牌宣言', href: '#about' },
      { label: '产品',   href: '#products' },
      { label: '验证',   href: '#projects' },
      { label: '创造者', href: '#resume' },
      { label: '联系',   href: '#contact' },
    ],
  },
  {
    title: '产品',
    links: [
      { label: 'AI 电子伴侣',    href: 'https://companion.colorloops.com' },
      { label: '零食推荐助手',   href: 'https://snack.colorloops.com' },
      { label: 'BL 内容实验室',  href: 'https://bl.colorloops.com' },
      { label: '高中选科顾问',   href: 'https://major.colorloops.com' },
      { label: '大学职业规划师', href: 'https://career.colorloops.com' },
    ],
  },
  {
    title: '品牌',
    links: [
      { label: '隐私政策', href: '/privacy' },
      { label: '使用条款', href: '/terms' },
      { label: '联系我们', href: 'mailto:hello@colorloops.com' },
    ],
  },
]

export function Footer() {
  return (
    <>
    <style>{`
      .footer-link { color: rgba(240,240,250,0.45); text-decoration: none; transition: color 0.2s ease; }
      .footer-link:hover { color: #f0f0fa; }
      .footer-legal-link { color: rgba(240,240,250,0.22); text-decoration: none; transition: color 0.2s ease; }
      .footer-legal-link:hover { color: rgba(240,240,250,0.55); }
    `}</style>
    <footer
      role="contentinfo"
      style={{
        background: '#050508',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '4rem 1.5rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle top gradient strip */}
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,107,91,0.4), rgba(167,139,250,0.4), rgba(45,212,191,0.4), transparent)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto' }}>

        {/* Top section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '2.5rem', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>

          {/* Brand column */}
          <div style={{ gridColumn: 'span 1' }}>
            {/* Logo mark */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{ width: 30, height: 30, borderRadius: '0.5rem', background: 'linear-gradient(135deg, #ff6b5b, #a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 16px rgba(255,107,91,0.35)' }}>
                <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 800, fontFamily: 'var(--font-display)', lineHeight: 1 }}>C</span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: '#f0f0fa', letterSpacing: '-0.02em' }}>Colorloops</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'rgba(240,240,250,0.35)', lineHeight: 1.65, maxWidth: 180, marginBottom: '0.5rem' }}>
              一个围绕陪伴、推荐、教育与内容智能体展开的 AI 产品品牌。
            </p>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(240,240,250,0.2)', letterSpacing: '0.08em' }}>彩色循环</p>
          </div>

          {/* Nav groups */}
          {NAV_GROUPS.map((g) => (
            <div key={g.title}>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.18em', color: 'rgba(240,240,250,0.28)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                {g.title}
              </h3>
              <ul role="list" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith('http') ? '_blank' : undefined}
                      rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="footer-link"
                      style={{ fontSize: '0.8rem' }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ paddingTop: '1.5rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(240,240,250,0.22)' }}>
            &copy; {YEAR} Colorloops / 彩色循环. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            {[
              { label: '隐私政策', href: '/privacy' },
              { label: '使用条款', href: '/terms' },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="footer-legal-link"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem' }}
              >
                {l.label}
              </a>
            ))}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(240,240,250,0.14)' }}>Built with Next.js + Vercel</span>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}
