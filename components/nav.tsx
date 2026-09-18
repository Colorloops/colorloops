'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { BrandLogo } from '@/components/brand/brand-logo'
import { CompanionLink, getCompanionUrl } from '@/components/brand/companion-link'

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header">
      <div className="site-header-inner site-container">
        <BrandLogo />
        <nav
          aria-label="主导航"
          className="site-nav"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menuOpen) {
              setMenuOpen(false)
              menuButton.current?.focus()
            }
          }}
        >
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span aria-hidden="true">{menuOpen ? '关闭' : '菜单'}</span>
          </button>
          <ul id="site-navigation" className={`nav-links${menuOpen ? ' is-open' : ''}`} onClick={() => setMenuOpen(false)}>
            <li><CompanionLink>聊一聊</CompanionLink></li>
            <li><Link href="/tests">测一测</Link></li>
            <li><Link href="/journal">读一读</Link></li>
            <li><Link href="/about">关于彩绪</Link></li>
          </ul>
        </nav>
        <div className="header-action">
          <CompanionLink className="button button-primary">免费开始使用</CompanionLink>
          {!getCompanionUrl() && <span className="availability-note">陪伴入口暂未开放</span>}
        </div>
      </div>
    </header>
  )
}
