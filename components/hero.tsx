'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// ── Particle canvas ──────────────────────────────────────────────
const PALETTE = ['#ff6b5b', '#a78bfa', '#2dd4bf', '#fbbf24', '#a3e635']

interface Particle {
  x: number; y: number
  vx: number; vy: number
  color: string; r: number; alpha: number
}

function useParticleCanvas(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = 0, H = 0, raf = 0
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const COUNT = window.innerWidth < 768 ? 60 : 130
    const pts: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      r: Math.random() * 1.4 + 0.5,
      alpha: Math.random() * 0.5 + 0.15,
    }))

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onTouch = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.touches[0].clientX - rect.left
      mouse.y = e.touches[0].clientY - rect.top
    }
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })

    const tick = () => {
      ctx.clearRect(0, 0, W, H)

      // Lines between nearby particles
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d  = Math.hypot(dx, dy)
          if (d < 88) {
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(240,240,250,${(1 - d / 88) * 0.055})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      for (const p of pts) {
        // Mouse repulsion
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d  = Math.hypot(dx, dy)
        if (d < 110) {
          const f = (110 - d) / 110
          p.vx += (dx / d) * f * 0.55
          p.vy += (dy / d) * f * 0.55
        }
        p.vx *= 0.983
        p.vy *= 0.983
        const spd = Math.hypot(p.vx, p.vy)
        if (spd > 1.3) { p.vx = (p.vx / spd) * 1.3; p.vy = (p.vy / spd) * 1.3 }

        p.x = (p.x + p.vx + W) % W
        p.y = (p.y + p.vy + H) % H

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, '0')
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [ref])
}

// ── Magnetic CTA button ──────────────────────────────────────────
function MagBtn({
  href, children, primary,
}: { href: string; children: React.ReactNode; primary?: boolean }) {
  const btnRef = useRef<HTMLAnchorElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 220, damping: 22 })
  const sy = useSpring(my, { stiffness: 220, damping: 22 })
  const [hot, setHot] = useState(false)

  const move = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = btnRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left - r.width  / 2) * 0.38)
    my.set((e.clientY - r.top  - r.height / 2) * 0.38)
  }, [mx, my])

  const leave = useCallback(() => { mx.set(0); my.set(0); setHot(false) }, [mx, my])

  return (
    <motion.a
      ref={btnRef}
      href={href}
      style={{
        x: sx, y: sy,
        display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
        padding: '0.72rem 1.8rem', borderRadius: '0.6rem',
        fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem',
        textDecoration: 'none', letterSpacing: '-0.01em', position: 'relative', overflow: 'hidden',
        ...(primary
          ? {
              background: '#ff6b5b', color: '#0a0a14',
              boxShadow: hot ? '0 0 36px rgba(255,107,91,0.6), 0 0 10px rgba(255,107,91,0.35)' : '0 0 20px rgba(255,107,91,0.28)',
              transition: 'box-shadow 0.25s ease',
            }
          : {
              background: 'rgba(255,255,255,0.055)', color: 'rgba(240,240,250,0.82)',
              border: '1px solid rgba(255,255,255,0.13)',
              boxShadow: hot ? '0 0 20px rgba(255,255,255,0.07)' : 'none',
              transition: 'box-shadow 0.25s ease, background 0.25s ease',
            }),
      }}
      onMouseMove={move}
      onMouseLeave={leave}
      onMouseEnter={() => setHot(true)}
    >
      {hot && primary && (
        <span aria-hidden="true" style={{
          position: 'absolute', inset: 0, borderRadius: 'inherit',
          background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)',
          backgroundSize: '200% auto', animation: 'shimmer 0.95s ease',
        }} />
      )}
      <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>{children}</span>
    </motion.a>
  )
}

// ── Orbit decoration ring ────────────────────────────────────────
function Ring({ size, dur, color, ccw, dashed }: { size: number; dur: number; color: string; ccw?: boolean; dashed?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={ccw ? 'animate-rotate-ccw' : 'animate-rotate-cw'}
      style={{
        '--dur': `${dur}s`,
        position: 'absolute',
        width: size, height: size,
        borderRadius: '50%',
        border: `1px ${dashed ? 'dashed' : 'solid'} ${color}`,
        left: `calc(50% - ${size / 2}px)`,
        top: `calc(50% - ${size / 2}px)`,
        pointerEvents: 'none',
      } as React.CSSProperties}
    />
  )
}

// ── Split-text entrance animation ────────────────────────────────
function SplitWords({ text, baseDelay = 0, style }: { text: string; baseDelay?: number; style?: React.CSSProperties }) {
  return (
    <span style={{ display: 'inline', ...style }}>
      {text.split(' ').map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: baseDelay + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  )
}

// ── Hero ─────────────────────────────────────────────────────────
export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useParticleCanvas(canvasRef)

  return (
    <section
      id="hero"
      aria-label="Hero 区域"
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', background: '#080810',
      }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}
      />

      {/* Radial ambient glows */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '18%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, background: 'radial-gradient(ellipse, rgba(255,107,91,0.10) 0%, transparent 68%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '5%', right: '8%', width: 440, height: 440, background: 'radial-gradient(ellipse, rgba(45,212,191,0.08) 0%, transparent 68%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '35%', left: '3%', width: 320, height: 320, background: 'radial-gradient(ellipse, rgba(167,139,250,0.07) 0%, transparent 68%)', borderRadius: '50%' }} />
      </div>

      {/* Orbit rings */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' }}>
        <Ring size={320}  dur={22} color="rgba(255,107,91,0.13)" />
        <Ring size={480}  dur={34} color="rgba(167,139,250,0.09)" ccw />
        <Ring size={660}  dur={52} color="rgba(45,212,191,0.07)" />
        <Ring size={860}  dur={72} color="rgba(251,191,36,0.05)"  ccw dashed />
        <Ring size={1060} dur={94} color="rgba(255,107,91,0.03)" />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '54rem', padding: '6rem 1.5rem 2rem', textAlign: 'center' }}>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.28rem 0.9rem', borderRadius: '2rem', marginBottom: '2rem',
            background: 'rgba(255,107,91,0.07)', border: '1px solid rgba(255,107,91,0.20)',
          }}
        >
          <span
            className="animate-pulse-glow"
            style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff6b5b', display: 'block', flexShrink: 0 }}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.67rem', letterSpacing: '0.18em', color: '#ff6b5b', textTransform: 'uppercase' }}>
            Chromatic Loop OS · System Online
          </span>
        </motion.div>

        {/* Brand heading */}
        <h1 style={{ marginBottom: '0.35rem', lineHeight: 1.0 }}>
          <SplitWords
            text="Colorloops"
            baseDelay={0.2}
            style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(3.8rem, 11vw, 7.5rem)',
              background: 'linear-gradient(135deg, #f0f0fa 0%, #ff6b5b 35%, #a78bfa 65%, #2dd4bf 100%)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.035em',
            }}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.48 }}
          style={{
            fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)',
            color: 'rgba(240,240,250,0.35)', letterSpacing: '0.18em',
            marginBottom: '1.75rem',
          }}
        >
          / 彩色循环
        </motion.p>

        {/* Tagline */}
        <div style={{ marginBottom: '2.75rem' }}>
          <SplitWords
            text="AI Product Builder · Independent Creator · Personal AI Universe"
            baseDelay={0.52}
            style={{
              fontFamily: 'var(--font-sans)', fontWeight: 400,
              fontSize: 'clamp(1rem, 2.4vw, 1.18rem)',
              color: 'rgba(240,240,250,0.52)', lineHeight: 1.65,
            }}
          />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.82 }}
          style={{ display: 'flex', gap: '0.9rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <MagBtn href="#products" primary>
            Explore Products
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </MagBtn>
          <MagBtn href="#about">
            About Me
          </MagBtn>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.05 }}
          style={{ marginTop: '3.75rem', display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          {[
            { v: '5+', l: 'AI Products',    c: '#ff6b5b' },
            { v: '3+', l: 'Years Building', c: '#2dd4bf' },
            { v: '∞',  l: 'Loop Spirit',    c: '#a78bfa' },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.65rem', color: s.c, lineHeight: 1, textShadow: `0 0 22px ${s.c}55` }}>{s.v}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', letterSpacing: '0.13em', color: 'rgba(240,240,250,0.32)', marginTop: '0.3rem', textTransform: 'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.45 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.45rem' }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', letterSpacing: '0.22em', color: 'rgba(240,240,250,0.22)', textTransform: 'uppercase' }}>scroll</span>
        <div style={{ width: 1, height: 38, position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.07)' }}>
          <div className="animate-scan-line" style={{ position: 'absolute', top: '-60%', left: 0, width: '100%', height: '55%', background: 'linear-gradient(to bottom, transparent, #ff6b5b, transparent)' }} />
        </div>
      </motion.div>
    </section>
  )
}
