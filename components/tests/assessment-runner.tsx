'use client'

import { useRef, useState } from 'react'
import { scoreAssessment } from '@/lib/assessments/score'
import { evaluateSafety } from '@/lib/assessments/safety'
import { clearLocalProgress, saveLocalProgress } from '@/lib/assessments/storage'
import type { AssessmentAnswers, AssessmentDefinition, AssessmentResult as Result } from '@/lib/assessments/types'
import { AssessmentResult } from './assessment-result'
import { ProgressControls } from './progress-controls'
import { useLocalAnswers } from './local-progress'
import { SafetyNotice } from './safety-notice'

export function AssessmentRunner({ assessment }: { assessment: AssessmentDefinition }) {
  const saved = useLocalAnswers(assessment)
  const [answers, setAnswers] = useState<AssessmentAnswers>({})
  const [consent, setConsent] = useState(false)
  const [stage, setStage] = useState<'intro' | 'answering' | 'result'>('intro')
  const [index, setIndex] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const [status, setStatus] = useState('')
  const introTitleRef = useRef<HTMLHeadingElement>(null)
  const questionRef = useRef<HTMLFieldSetElement>(null)
  const total = assessment.questions.length
  const savedCount = Object.keys(saved).length
  const question = assessment.questions[index]
  function focusAfterRender(target: React.RefObject<HTMLElement | null>) {
    requestAnimationFrame(() => target.current?.focus())
  }
  function showResult(current: AssessmentAnswers) {
    try { setResult(scoreAssessment(assessment, current)); setStage('result') }
    catch { setStatus('暂时无法生成结果，请重新开始，或稍后再试。') }
  }
  function reset() {
    const cleared = clearLocalProgress(assessment.slug)
    setAnswers({}); setResult(null); setIndex(0); setConsent(false); setStage('intro')
    setStatus(cleared ? '已清除本次本地记录。' : '无法清除本地记录，请在浏览器设置中清除本站数据。')
    focusAfterRender(introTitleRef)
  }
  return <div className="assessment-runner">
    {stage !== 'intro' && <SafetyNotice outcome={evaluateSafety(assessment, answers)} />}
    {stage === 'intro' && <section aria-labelledby="assessment-intro-title"><h2 id="assessment-intro-title" ref={introTitleRef} tabIndex={-1}>开始前，给自己一点时间</h2><p>{assessment.description}</p><p>{total} 题{assessment.estimatedMinutes ? ` · 约 ${assessment.estimatedMinutes} 分钟` : ''}。你可以随时暂停或清除本地记录。</p>
      <div className="assessment-boundary"><p>{assessment.safety.disclaimer}</p>{assessment.safety.audience && <p>适用人群：{assessment.safety.audience}</p>}{assessment.safety.recallPeriod && <p>回想范围：{assessment.safety.recallPeriod}</p>}{assessment.safety.limitations?.map((limitation) => <p key={limitation}>{limitation}</p>)}<p>来源：{assessment.source.url ? <a className="text-link" href={assessment.source.url} target="_blank" rel="noopener noreferrer">{assessment.source.label}</a> : assessment.source.label}</p>{assessment.source.citation && <p>{assessment.source.citation}</p>}</div>
      <p>答案只保存在本机浏览器，不上传。共用设备上，完成后请清除记录。</p>
      {savedCount > 0 && <p className="test-local-note">发现本机记录：已答 {savedCount} / {total} 题。继续前请再次确认下面的说明。</p>}
      <label className="assessment-consent"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />我已了解结果仅供参考，不用于诊断，并同意在本机保存答题进度。</label>
      <button className="button button-primary" disabled={!consent || total === 0} onClick={() => { setAnswers(saved); if (savedCount === total) showResult(saved); else { setIndex(assessment.questions.findIndex((item) => saved[item.id] === undefined)); setStage('answering'); focusAfterRender(questionRef) } }}>{savedCount === total && total > 0 ? '查看上次结果' : savedCount ? '继续测试' : '开始测试'}</button>
    </section>}
    {stage === 'answering' && question && <section><div className="assessment-progress"><p>已答 {Object.keys(answers).length} / {total} 题</p><span>第 {index + 1} 题</span></div><progress value={Object.keys(answers).length} max={total} aria-label="答题进度" />
      <fieldset className="assessment-question" ref={questionRef} tabIndex={-1}><legend>{question.prompt}</legend>{question.description && <p>{question.description}</p>}<div className="assessment-options">{question.options.map((option) => <label key={option.value}><input type="radio" name={question.id} value={option.value} checked={answers[question.id] === option.value} onChange={() => {
        const next = { ...answers, [question.id]: option.value }; setAnswers(next)
        if (!saveLocalProgress(assessment.slug, { answers: next })) setStatus('本机无法保存进度；你仍可完成测试，离开页面后进度会丢失。')
      }} />{option.label}</label>)}</div></fieldset>
      <div className="assessment-actions"><button className="button button-secondary" disabled={index === 0} onClick={() => { setIndex(index - 1); focusAfterRender(questionRef) }}>上一题</button><button className="button button-primary" disabled={answers[question.id] === undefined} onClick={() => { if (index === total - 1) showResult(answers); else { setIndex(index + 1); focusAfterRender(questionRef) } }}>{index === total - 1 ? '查看结果' : '下一题'}</button></div>
    </section>}
    {stage === 'result' && result && <AssessmentResult assessment={assessment} result={result} />}
    {(stage !== 'intro' || savedCount > 0) && <ProgressControls onRestart={reset} onClear={reset} />}
    <p role="status" className="test-local-note">{status}</p>
  </div>
}
