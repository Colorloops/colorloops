'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { label: 'Manifest', href: '#about'    },
  { label: 'Products', href: '#products' },
  { label: 'Proof',    href: '#projects' },
  { label: 'Builder',  href: '#resume'   },
  { label: 'Contact',  href: '#contact'  },
]

const SPECTRUM = ['#ff6b5b', '#a78bfa', '#2dd4bf', '#fbbf24', '#a3e635']

export function Nav() {
  const [scrolled,      setScrolled]      = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [menuOpen,      setMenuOpen]      = useState(false)
  const [dotColor,      setDotColor]      = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_ITEMS.map(n => n.href.slice(1))
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const t = setInterval(() => setDotColor(p => (p + 1) % SPECTRUM.length), 900)
    return () => clearInterval(t)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? 'rgba(8,8,16,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(22px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(22px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
          transition: 'all 0.35s ease',
        }}
      >
        <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.25rem', height: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'none', border: 'none', cursor: 'pointer' }}
            aria-label="Colorloops 首页"
          >
            <div style={{ position: 'relative', width: '1.75rem', height: '1.75rem', flexShrink: 0 }}>
              {/* Conic gradient ring */}
              <div
                className="animate-rotate-cw"
                style={{
                  '--dur': '4s',
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: 'conic-gradient(from 0deg, #ff6b5b, #a78bfa, #2dd4bf, #fbbf24, #ff6b5b)',
                  padding: '2px',
                } as React.CSSProperties}
              >
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#080810' }} />
              </div>
              {/* Inner dot */}
              <div
                className="animate-pulse-glow"
                style={{
                  position: 'absolute', inset: '4px', borderRadius: '50%',
                  background: SPECTRUM[dotColor],
                  transition: 'background 0.6s ease',
                }}
              />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', color: '#f0f0fa', letterSpacing: '-0.01em' }}>
              Colorloops
              <span style={{ marginLeft: '0.4rem', fontSize: '0.72rem', fontWeight: 400, color: 'rgba(240,240,250,0.38)', fontFamily: 'var(--font-mono)' }}>
                / 彩色循环
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex" style={{ alignItems: 'center', gap: '0.125rem' }}>
            {NAV_ITEMS.map((item, i) => {
              const active = activeSection === item.href.slice(1)
              return (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  style={{
                    position: 'relative', padding: '0.35rem 0.85rem',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.05em',
                    color: active ? SPECTRUM[i] : 'rgba(240,240,250,0.45)',
                    transition: 'color 0.2s ease',
                    borderRadius: '0.5rem',
                  }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.8)' }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(240,240,250,0.45)' }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      style={{
                        position: 'absolute', inset: 0, borderRadius: '0.5rem',
                        background: `${SPECTRUM[i]}18`,
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </button>
              )
            })}

            <a
              href="mailto:hello@colorloops.com"
              style={{
                marginLeft: '0.75rem', padding: '0.35rem 1rem', borderRadius: '0.55rem',
                fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.04em',
                background: 'rgba(255,107,91,0.10)', border: '1px solid rgba(255,107,91,0.28)',
                color: '#ff6b5b', textDecoration: 'none', transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                const t = e.currentTarget
                t.style.background = 'rgba(255,107,91,0.20)'
                t.style.boxShadow  = '0 0 18px rgba(255,107,91,0.28)'
              }}
              onMouseLeave={e => {
                const t = e.currentTarget
                t.style.background = 'rgba(255,107,91,0.10)'
                t.style.boxShadow  = 'none'
              }}
            >
              Get in touch
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            onClick={() => setMenuOpen(v => !v)}
            className="md:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '5px' }}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 1 ? { opacity: 0, scaleX: 0 } : i === 0 ? { rotate: 45, y: 7 } : { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.2 }}
                style={{ display: 'block', height: '1.5px', width: '20px', background: SPECTRUM[i * 2], transformOrigin: 'center' }}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              position: 'fixed', top: '4rem', left: 0, right: 0, zIndex: 40,
              background: 'rgba(12,12,26,0.96)',
              backdropFilter: 'blur(24px)',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <nav style={{ maxWidth: '72rem', margin: '0 auto', padding: '1rem 1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {NAV_ITEMS.map((item, i) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.75rem 0.75rem', borderRadius: '0.75rem',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(240,240,250,0.7)', textAlign: 'left',
                    transition: 'background 0.15s ease, color 0.15s ease',
                    fontFamily: 'var(--font-mono)', fontSize: '0.82rem',
                  }}
                  onMouseEnter={e => {
                    const t = e.currentTarget as HTMLElement
                    t.style.background = 'rgba(255,255,255,0.05)'
                    t.style.color = '#f0f0fa'
                  }}
                  onMouseLeave={e => {
                    const t = e.currentTarget as HTMLElement
                    t.style.background = 'none'
                    t.style.color = 'rgba(240,240,250,0.7)'
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: SPECTRUM[i], flexShrink: 0 }} />
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
