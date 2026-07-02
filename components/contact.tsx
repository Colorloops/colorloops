'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, GitBranch, Globe, AtSign, ArrowUpRight, Radio } from 'lucide-react'

const NODES = [
  { icon: Mail,      label: '邮件联系', handle: 'hello@colorloops.com', href: 'mailto:hello@colorloops.com', color: '#ff6b5b', desc: '最快的联系方式 · 通常 24h 回复', external: false },
  { icon: GitBranch, label: 'GitHub',  handle: '@colorloops',           href: 'https://github.com/colorloops', color: '#f0f0fa', desc: '开源项目与代码仓库', external: true },
  { icon: Globe,     label: 'LinkedIn', handle: 'colorloops',           href: 'https://linkedin.com/in/colorloops', color: '#60a5fa', desc: '职业经历与求职网络', external: true },
  { icon: AtSign,    label: 'X / Twitter', handle: '@colorloops_ai',    href: 'https://x.com/colorloops_ai', color: '#a78bfa', desc: '产品动态与灵感碎片', external: true },
]

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  function handleSignal() {
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 1200)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section
      id="contact"
      ref={ref}
      aria-label="联系方式"
      style={{ padding: '7rem 1.5rem', background: 'linear-gradient(180deg, #0c0c1a 0%, #080810 100%)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Pulsing ring bg */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '25%', transform: 'translate(-50%, -50%)', width: 600, height: 600, borderRadius: '50%', border: '1px solid rgba(255,107,91,0.06)', pointerEvents: 'none', animation: 'signal-ring 4s ease-out infinite' }} />
      <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '25%', transform: 'translate(-50%, -50%)', width: 400, height: 400, borderRadius: '50%', border: '1px solid rgba(255,107,91,0.09)', pointerEvents: 'none', animation: 'signal-ring 4s ease-out 1.3s infinite' }} />
      <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '25%', transform: 'translate(-50%, -50%)', width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(255,107,91,0.14)', pointerEvents: 'none', animation: 'signal-ring 4s ease-out 2.6s infinite' }} />

      <style>{`
        @keyframes signal-ring {
          0%   { opacity: 0.9; transform: translate(-50%, -50%) scale(0.5); }
          100% { opacity: 0;   transform: translate(-50%, -50%) scale(1.5); }
        }
      `}</style>

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Eyebrow */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.875rem' }}>
          <span style={{ width: 28, height: 1, background: '#ff6b5b', display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#ff6b5b', textTransform: 'uppercase' }}>Contact</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* LEFT — CTA + terminal */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.07 }}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', color: '#f0f0fa', lineHeight: 1.15, marginBottom: '1.25rem' }}
            >
              有想法？
              <br />
              <span style={{ background: 'linear-gradient(135deg, #ff6b5b 0%, #a78bfa 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                发送信号。
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              style={{ fontSize: '0.88rem', color: 'rgba(240,240,250,0.52)', lineHeight: 1.75, marginBottom: '2rem' }}
            >
              无论是产品合作、工作机会，还是单纯想聊聊 AI 的未来，我都很乐意听。
            </motion.p>

            {/* Primary email CTA */}
            <motion.a
              href="mailto:hello@colorloops.com"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.22 }}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(255,107,91,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                padding: '0.8rem 1.75rem', borderRadius: '2rem',
                background: 'linear-gradient(135deg, #ff6b5b 0%, #c0392b 100%)',
                color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 600,
                fontSize: '0.88rem', textDecoration: 'none',
                boxShadow: '0 4px 24px rgba(255,107,91,0.28)',
                marginBottom: '1rem',
              }}
            >
              <Mail size={16} />
              发邮件联系
              <ArrowUpRight size={14} />
            </motion.a>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(240,240,250,0.25)', marginTop: '0.75rem' }}
            >
              UTC+8 · 通常在 24 小时内回复
            </motion.p>

            {/* "Send Signal" interactive button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 }}
              style={{ marginTop: '2.5rem', padding: '1.25rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(240,240,250,0.3)', marginBottom: '0.875rem', letterSpacing: '0.1em' }}>// 传递一个信号</div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <motion.button
                  onClick={handleSignal}
                  disabled={sending || sent}
                  whileHover={!sent ? { scale: 1.05 } : {}}
                  whileTap={!sent ? { scale: 0.96 } : {}}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                    padding: '0.55rem 1.25rem', borderRadius: '2rem', cursor: sent ? 'default' : 'pointer',
                    background: sent ? 'rgba(45,212,191,0.12)' : 'rgba(255,107,91,0.10)',
                    border: `1px solid ${sent ? 'rgba(45,212,191,0.3)' : 'rgba(255,107,91,0.28)'}`,
                    color: sent ? '#2dd4bf' : '#ff6b5b',
                    fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Radio size={13} style={{ animation: sending ? 'spin 1s linear infinite' : 'none' }} />
                  {sent ? 'signal_received ✓' : sending ? 'transmitting...' : 'ping colorloops'}
                </motion.button>
                {sent && (
                  <motion.span
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(240,240,250,0.35)' }}
                  >
                    节点已响应
                  </motion.span>
                )}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — connection nodes */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 }}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', color: 'rgba(240,240,250,0.28)', textTransform: 'uppercase', marginBottom: '1.25rem' }}
            >
              连接节点
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {NODES.map((node, i) => {
                const Icon = node.icon
                return (
                  <motion.a
                    key={node.label}
                    href={node.href}
                    target={node.external ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={`${node.label}: ${node.handle}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                    whileHover={{ x: 4, boxShadow: `0 8px 32px ${node.color}18` }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      padding: '1rem 1.25rem', borderRadius: '0.875rem',
                      background: 'rgba(255,255,255,0.028)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      textDecoration: 'none',
                      transition: 'border-color 0.2s ease',
                    }}
                  >
                    {/* Icon */}
                    <div style={{ width: 40, height: 40, borderRadius: '0.75rem', background: `${node.color}15`, border: `1px solid ${node.color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color={node.color} />
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.85rem', color: '#f0f0fa', marginBottom: '0.15rem' }}>{node.label}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: node.color, marginBottom: '0.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.handle}</div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(240,240,250,0.35)' }}>{node.desc}</div>
                    </div>

                    <ArrowUpRight size={14} color="rgba(240,240,250,0.2)" style={{ flexShrink: 0 }} />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
