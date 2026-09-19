'use client'

import { useState } from 'react'
import type { AssessmentDefinition } from '@/lib/assessments/types'
import { clearAllLocalProgress } from '@/lib/assessments/storage'
import { TestCard } from './test-card'

const filters = [{ id: 'all', label: '全部测试' }, { id: 'exploration', label: '彩绪探索' }, { id: 'professional', label: '专业自测' }] as const

export function TestCatalog({ assessments }: { assessments: readonly AssessmentDefinition[] }) {
  const [kind, setKind] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [revision, setRevision] = useState(0)
  const released = assessments.filter((assessment) => assessment.release !== 'blocked')
  const visible = released.filter((assessment) => (kind === 'all' || assessment.kind === kind) && `${assessment.title} ${assessment.description} ${assessment.category ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <>
      <div className="test-filters">
        <div role="tablist" aria-label="测试类型">{filters.map((filter, index) => <button key={filter.id} id={`filter-${filter.id}`} type="button" role="tab" aria-selected={kind === filter.id} aria-controls="test-list" tabIndex={kind === filter.id ? 0 : -1} onClick={() => setKind(filter.id)} onKeyDown={(event) => {
          const offset = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? filters.length - 1 : (index + offset + filters.length) % filters.length
          if (offset || event.key === 'Home' || event.key === 'End') {
            event.preventDefault()
            setKind(filters[next].id)
            document.getElementById(`filter-${filters[next].id}`)?.focus()
          }
        }}>{filter.label}</button>)}</div>
        <label className="test-search">搜索测试<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="找一个贴近此刻的问题" /></label>
      </div>
      <div id="test-list" role="tabpanel" aria-labelledby={`filter-${kind}`} tabIndex={0}>
        {visible.length ? <div className="test-grid">{visible.map((assessment) => <TestCard key={`${assessment.slug}-${revision}`} assessment={assessment} />)}</div> : <div className="test-empty"><h2>{released.length ? '没有找到匹配的测试' : '测评正在准备中'}</h2><p>{released.length ? '换一个关键词，或选择其他类型试试。' : '我们正在核对题目、来源与解读边界。审核完成后，你可以从这里开始。'}</p></div>}
      </div>
      <section className="test-privacy" aria-labelledby="local-records-title"><div><h2 id="local-records-title">记录留在你的浏览器里</h2><p>无需登录。答题记录只保存在本机浏览器，不上传，也不会出现在分享链接中。共用设备上，建议结束后清除记录。</p></div><button className="button button-secondary" onClick={() => {
        const cleared = clearAllLocalProgress()
        setStatus(cleared ? '已清除全部本地测评记录。' : '无法清除本地记录，请在浏览器设置中清除本站数据。')
        setRevision((value) => value + 1)
      }}>清除全部本地测评记录</button><p role="status">{status}</p></section>
    </>
  )
}
