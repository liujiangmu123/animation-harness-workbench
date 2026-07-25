'use client'

import { useMemo, useState } from 'react'
import { MessageCircleQuestion, Radar, Sparkles } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import { SCIENCE_AUDIENCE_LABELS, TopicBlindspotScanSchema, type ScienceAudience, type TopicBlindspotScan } from '@/lib/science/schemas'
import { buildInterview, type InterviewQuestion } from '@/lib/interview-kit'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/science.css'
import '@/app/styles/methodology.css'

type ContentMode = 'science' | 'general'

// 可勾选的三组扫描结果:误解并入“常见误解”,惊奇点/缺口并入“重点覆盖”;翻车点仅展示提醒
const SCAN_GROUPS = [
  { key: 'm', field: 'misconceptions', label: '误解', hint: '勾选后并入“常见误解”' },
  { key: 's', field: 'surprises', label: '惊奇点', hint: '勾选后并入“重点覆盖”' },
  { key: 'g', field: 'gaps', label: '认知缺口', hint: '勾选后并入“重点覆盖”' },
] as const

const splitList = (value: string) => value.split(/[,，\n]/).map((item) => item.trim()).filter(Boolean)

export function ScriptGenerateDialog({ project, open, onClose, onGenerated }: { project: Project; open: boolean; onClose: () => void; onGenerated: (value: Project) => void }) {
  const [mode, setMode] = useState<ContentMode>('science')
  const [theme, setTheme] = useState(project.brief || project.title)
  const [topic, setTopic] = useState(project.science?.topic || '')
  const [shotCount, setShotCount] = useState(project.shots.length || 6)
  const [audience, setAudience] = useState('内容创作者')
  const [scienceAudience, setScienceAudience] = useState<ScienceAudience>(project.science?.audience || 'general')
  const [misconceptions, setMisconceptions] = useState((project.science?.misconceptions ?? []).join('\n'))
  const [focusPoints, setFocusPoints] = useState('')
  const [tone, setTone] = useState('清晰、直接、有节奏')
  const [replace, setReplace] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [scan, setScan] = useState<TopicBlindspotScan | null>(null)
  const [scanLoading, setScanLoading] = useState(false)
  const [scanError, setScanError] = useState('')
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [merged, setMerged] = useState<Record<string, boolean>>({})
  // 访谈机制（fablezhidao 模式 3）:主题里没写的信息缺口先反问创作者,已答的题按关键词自动跳过
  const [interviewExpanded, setInterviewExpanded] = useState(false)
  const [interviewAnswers, setInterviewAnswers] = useState<Record<string, string>>({})
  const [interviewDone, setInterviewDone] = useState<Record<string, boolean>>({})
  const scanTopic = (topic || theme).trim()
  const hasChecked = Object.entries(checked).some(([key, value]) => value && !merged[key])
  const interviewQuestions = useMemo(
    () => buildInterview({ title: project.title, brief: theme }).filter((question) => !interviewDone[question.id]),
    [project.title, theme, interviewDone],
  )
  const mergeInterviewAnswer = (question: InterviewQuestion) => {
    const answer = (interviewAnswers[question.id] ?? '').trim()
    if (!answer) return
    setTheme((previous) => [previous.trim(), `【${question.question}】${answer}`].filter(Boolean).join('\n'))
    setInterviewDone((previous) => ({ ...previous, [question.id]: true }))
  }
  const runScan = async () => {
    setScanLoading(true); setScanError('')
    try {
      // api-client 不在本任务可改清单内,扫描直接请求同一 route 的 blindspot-scan 分支
      const response = await fetch(`/api/projects/${project.id}/script/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'blindspot-scan', topic: scanTopic, audience: scienceAudience }),
      })
      const body = (await response.json().catch(() => ({}))) as { data?: unknown; error?: { message?: string } }
      if (!response.ok) throw new Error(body.error?.message || `扫描失败 (${response.status})`)
      setScan(TopicBlindspotScanSchema.parse(body.data))
      setChecked({}); setMerged({})
    } catch (caught) { setScanError(caught instanceof Error ? caught.message : '扫描失败') } finally { setScanLoading(false) }
  }
  const mergeChecked = () => {
    if (!scan) return
    const pick = (items: string[], prefix: string) => items.filter((_, index) => checked[`${prefix}${index}`] && !merged[`${prefix}${index}`])
    const appendLines = (previous: string, items: string[]) => {
      const existing = new Set(splitList(previous))
      const additions = items.filter((item) => !existing.has(item))
      return [previous.trim(), ...additions].filter(Boolean).join('\n')
    }
    const pickedMisconceptions = pick(scan.misconceptions, 'm')
    const pickedFocus = [...pick(scan.surprises, 's'), ...pick(scan.gaps, 'g')]
    if (pickedMisconceptions.length) setMisconceptions((previous) => appendLines(previous, pickedMisconceptions))
    if (pickedFocus.length) setFocusPoints((previous) => appendLines(previous, pickedFocus))
    setMerged((previous) => ({ ...previous, ...Object.fromEntries(Object.keys(checked).filter((key) => checked[key]).map((key) => [key, true])) }))
    setChecked({})
  }
  const generate = async () => {
    setLoading(true); setError('')
    try {
      const payload = mode === 'science'
        ? { mode, theme, topic, audience: scienceAudience, aspectRatio: project.aspectRatio, shotCount, tone, replace, misconceptions: splitList(misconceptions), focusPoints: splitList(focusPoints) }
        : { mode, theme, aspectRatio: project.aspectRatio, shotCount, audience, tone, replace }
      const updated = await api.generateScript(project.id, payload)
      onGenerated(updated); onClose()
    } catch (caught) { setError(caught instanceof Error ? caught.message : '生成失败') } finally { setLoading(false) }
  }
  return (
    <Dialog open={open} title="AI 生成完整分镜" onClose={onClose}>
      <div className="form-stack">
        <div className="mode-switch" role="radiogroup" aria-label="内容模式">
          <button type="button" className={mode === 'science' ? 'active' : ''} onClick={() => setMode('science')}>科普模式<small>黄金结构:钩子→缺口→解释→类比→证据→总结</small></button>
          <button type="button" className={mode === 'general' ? 'active' : ''} onClick={() => setMode('general')}>通用模式<small>沿用原有短视频编导逻辑</small></button>
        </div>
        <label>主题<textarea value={theme} onChange={(e) => setTheme(e.target.value)} rows={4} /></label>
        {interviewQuestions.length > 0 && (
          <div className="interview-block">
            <div className="interview-head">
              <Button icon={<MessageCircleQuestion size={16} />} onClick={() => setInterviewExpanded((value) => !value)}>
                {interviewExpanded ? '收起访谈' : `先让 AI 采访你 · ${interviewQuestions.length} 题待答`}
              </Button>
              <small className="science-hint">主题里没写的信息缺口是脚本返工的源头——优先答会改变结构的问题，答案自动并入主题；已交代的题自动跳过</small>
            </div>
            {interviewExpanded && (
              <ul className="interview-list">
                {interviewQuestions.map((question) => (
                  <li key={question.id} className="interview-item">
                    <div className="interview-q-row">
                      <span className={`interview-impact interview-impact-${question.archImpact}`}>
                        {question.archImpact === 'high' ? '改结构' : question.archImpact === 'medium' ? '改内容' : '改收尾'}
                      </span>
                      <p className="interview-question">{question.question}</p>
                    </div>
                    <p className="interview-why">{question.why}</p>
                    {question.options && (
                      <div className="interview-options">
                        {question.options.map((option) => (
                          <button
                            key={option}
                            type="button"
                            className={interviewAnswers[question.id] === option ? 'picked' : ''}
                            onClick={() => setInterviewAnswers((previous) => ({ ...previous, [question.id]: option }))}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="interview-answer-row">
                      <input
                        value={interviewAnswers[question.id] ?? ''}
                        placeholder="自由作答，或点上方选项"
                        onChange={(e) => setInterviewAnswers((previous) => ({ ...previous, [question.id]: e.target.value }))}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); mergeInterviewAnswer(question) } }}
                      />
                      <Button disabled={!(interviewAnswers[question.id] ?? '').trim()} onClick={() => mergeInterviewAnswer(question)}>并入主题</Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {mode === 'science' && (
          <div className="blindspot-block">
            <div className="blindspot-head">
              <Button icon={<Radar size={16} />} disabled={scanLoading || !scanTopic} onClick={runScan}>{scanLoading ? '扫描中…' : '扫描选题盲区'}</Button>
              <small className="science-hint">生成前先发现观众的未知——误解、惊奇点与认知缺口</small>
            </div>
            {scanError && <p className="form-error">{scanError}</p>}
            {scan && (
              <div className="blindspot-result">
                {scan.notice && <p className="blindspot-notice">{scan.notice}</p>}
                <div className="blindspot-cards">
                  {SCAN_GROUPS.map(({ key, field, label, hint }) => (
                    <section key={key} className="blindspot-card">
                      <h4>{label}<small>{hint}</small></h4>
                      {scan[field].length === 0 ? <p className="blindspot-empty">暂无条目</p> : (
                        <ul>
                          {scan[field].map((text, index) => {
                            const itemKey = `${key}${index}`
                            return (
                              <li key={itemKey} className={merged[itemKey] ? 'merged' : ''}>
                                <label>
                                  <input type="checkbox" checked={Boolean(checked[itemKey])} disabled={Boolean(merged[itemKey])} onChange={(e) => setChecked((previous) => ({ ...previous, [itemKey]: e.target.checked }))} />
                                  <span>{text}</span>
                                  {merged[itemKey] && <em>已并入</em>}
                                </label>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </section>
                  ))}
                  <section className="blindspot-card blindspot-pitfalls">
                    <h4>翻车点<small>仅作提醒,不进入生成</small></h4>
                    {scan.pitfalls.length === 0 ? <p className="blindspot-empty">暂无条目</p> : (
                      <ul>{scan.pitfalls.map((text, index) => <li key={index}><span>{text}</span></li>)}</ul>
                    )}
                  </section>
                </div>
                <div className="blindspot-merge">
                  <Button disabled={!hasChecked} onClick={mergeChecked}>并入勾选项</Button>
                  <small className="science-hint">误解并入“常见误解”,惊奇点与缺口并入“重点覆盖”</small>
                </div>
              </div>
            )}
          </div>
        )}
        {mode === 'science' && (
          <label>核心知识点
            <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="用一句话写清要讲透的那个知识点(留空则取主题)" />
            <small className="science-hint">一个视频只讲清一个知识点,贪多必失焦</small>
          </label>
        )}
        {mode === 'science' && (
          <label>常见误解
            <textarea value={misconceptions} onChange={(e) => setMisconceptions(e.target.value)} rows={2} placeholder="如:金鱼记忆只有 7 秒,人只用了 10% 的大脑" />
            <small className="science-hint">逗号或换行分隔;只填观众真实持有的误解,生成器会安排“误解纠正”镜头并给出因果替代解释</small>
          </label>
        )}
        {mode === 'science' && (
          <label>重点覆盖
            <textarea value={focusPoints} onChange={(e) => setFocusPoints(e.target.value)} rows={2} placeholder="观众的惊奇点/认知缺口,逗号或换行分隔(可由盲区扫描勾选并入)" />
            <small className="science-hint">每条至少安排一镜覆盖,优先做成钩子或证据素材;留空则不约束</small>
          </label>
        )}
        <div className="form-grid">
          <label>镜头数量<input type="number" min={1} max={100} value={shotCount} onChange={(e) => setShotCount(Number(e.target.value))} /></label>
          {mode === 'science'
            ? <label>受众<select value={scienceAudience} onChange={(e) => setScienceAudience(e.target.value as ScienceAudience)}>
                {(Object.keys(SCIENCE_AUDIENCE_LABELS) as ScienceAudience[]).map((value) => <option key={value} value={value}>{SCIENCE_AUDIENCE_LABELS[value]}</option>)}
              </select></label>
            : <label>受众<input value={audience} onChange={(e) => setAudience(e.target.value)} /></label>}
        </div>
        <label>表达语气<input value={tone} onChange={(e) => setTone(e.target.value)} /></label>
        <label className="check-row"><input type="checkbox" checked={replace} onChange={(e) => setReplace(e.target.checked)} />替换现有镜头（生成前自动备份）</label>
        {error && <p className="form-error">{error}</p>}
        <footer className="dialog-actions"><Button onClick={onClose}>取消</Button><Button variant="primary" icon={<Sparkles size={16} />} disabled={loading || !theme.trim()} onClick={generate}>{loading ? '生成中' : '生成分镜'}</Button></footer>
      </div>
    </Dialog>
  )
}
