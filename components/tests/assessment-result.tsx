'use client'

import { useEffect, useRef, useState } from 'react'
import type { AssessmentDefinition, AssessmentResult as Result } from '@/lib/assessments/types'

function escapeXml(text: string) {
  return text.replace(/[<>&"']/g, (character) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[character]!)
}

export function AssessmentResult({ assessment, result }: { assessment: AssessmentDefinition; result: Result }) {
  const content = assessment.results[result.resultId]
  const [copyStatus, setCopyStatus] = useState('')
  const resultTitleRef = useRef<HTMLHeadingElement>(null)
  const path = `/tests/${assessment.slug}`
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600"><rect width="1000" height="600" rx="40" fill="#FFF9F2"/><circle cx="900" cy="70" r="200" fill="#F7B2D9"/><text x="70" y="110" font-size="28" fill="#6E6477">Colorloops 彩绪 · 自我探索</text><text x="70" y="230" font-size="30" fill="#30283F">${escapeXml(assessment.title)}</text><text x="70" y="330" font-size="42" fill="#30283F">${escapeXml(content.title)}</text><text x="70" y="510" font-size="24" fill="#6E6477">一次当下的观察，不是诊断，也不是固定标签。</text></svg>`
  useEffect(() => { resultTitleRef.current?.focus() }, [])
  return <section className="assessment-result" aria-labelledby="result-title">
    <p className="section-kicker">这一次的自我观察</p><h2 id="result-title" ref={resultTitleRef} tabIndex={-1}>{content.title}</h2>
    <p>{content.summary}</p>{content.description && <p>{content.description}</p>}
    {assessment.kind === 'professional' && <p>本次得分：{result.total}。结果仅供筛查参考，不能替代专业诊断；如有困扰，请寻求专业支持。</p>}
    {content.recommendations && <ul>{content.recommendations.map((item) => <li key={item}>{item}</li>)}</ul>}
    <p className="assessment-boundary">{assessment.safety.disclaimer}</p>
    {assessment.kind === 'exploration' && <section className="exploration-share-card" aria-label="匿名探索分享卡"><p>Colorloops 彩绪 · {assessment.title}</p><strong>{content.title}</strong><p>一次当下的观察，不是诊断，也不是固定标签。</p><a className="text-link" href={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(card)}`} download={`${assessment.slug}-colorloops.svg`}>下载匿名分享卡</a><small>卡片含探索标题，不含姓名、答案或分数。下载后由你决定是否分享。</small></section>}
    <div className="assessment-actions"><a className="text-link" href={path}>分享测试链接</a><button className="button button-secondary" onClick={async () => {
      try { await navigator.clipboard.writeText(new URL(path, window.location.origin).href); setCopyStatus('已复制测试链接，不含答案或结果。') }
      catch { setCopyStatus('暂时无法复制，请使用旁边的测试链接。') }
    }}>复制测试链接</button></div><p aria-live="polite">{copyStatus}</p>
  </section>
}
