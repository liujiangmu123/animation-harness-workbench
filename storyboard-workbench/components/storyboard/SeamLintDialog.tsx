'use client'

import { Fragment, useEffect, useState } from 'react'
import { CheckCircle2, CircleX, Copy, Info, Lightbulb, MoveRight, RefreshCw, TriangleAlert } from 'lucide-react'
import type { HeroChain, SeamLintIssue, SeamLintLevel, SeamStats, SeamUpgradeHint } from '@/lib/library/seam-rules'
import {
  HERO_SOURCE_LABELS,
  SEAM_INTENT_COVERAGE_WARN_RATIO,
  SEAM_INTENT_LABELS,
  SEAM_INTENT_ORDER,
  SEAM_LINT_LEVEL_LABELS,
  SEAM_LINT_LEVEL_ORDER,
} from '@/components/storyboard/seam-meta'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/v2-seam-audio-style.css'

type Props = {
  projectId: string
  open: boolean
  onClose: () => void
}

/** 路由实际返回 issues + chain + stats + upgradeHints；api-client 只声明了 issues，这里补齐类型 */
type SeamLintResponse = {
  issues: SeamLintIssue[]
  chain?: HeroChain
  stats?: SeamStats
  upgradeHints?: SeamUpgradeHint[]
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // 非安全上下文兜底：临时 textarea + execCommand
    const holder = document.createElement('textarea')
    holder.value = text
    holder.style.position = 'fixed'
    holder.style.opacity = '0'
    document.body.appendChild(holder)
    holder.select()
    const done = document.execCommand('copy')
    holder.remove()
    return done
  }
}

function LevelBadge({ level }: { level: SeamLintLevel }) {
  const icon = level === 'error' ? <CircleX size={12} /> : level === 'warning' ? <TriangleAlert size={12} /> : <Info size={12} />
  return (
    <span className={`lint-badge lint-badge-${level}`}>
      {icon}
      {SEAM_LINT_LEVEL_LABELS[level]}
    </span>
  )
}

const percentOf = (ratio: number) => `${Math.round(ratio * 100)}%`

/** 蒙太奇意图覆盖统计条：覆盖率 + 意图分布 + 花式占比 + 声桥 J/L + carryOver 使用率 */
function SeamStatsStrip({ stats }: { stats: SeamStats }) {
  if (stats.totalSeams === 0) return null
  const lowCoverage = stats.intentCoverage < SEAM_INTENT_COVERAGE_WARN_RATIO
  const usedIntents = SEAM_INTENT_ORDER.filter((intent) => stats.intentDistribution[intent] > 0)
  return (
    <div className="seamstats">
      <div className="seamstats-head">
        <strong>蒙太奇意图统计</strong>
        <span>Murch 剪切动机排序：情绪 51% &gt; 故事 23% &gt; 节奏 10%——意图声明是接缝的故事层表态</span>
      </div>
      <div className="seamstats-grid">
        <span className="seamstats-cell">
          <i>总缝数</i>
          <b>{stats.totalSeams}</b>
        </span>
        <span className={`seamstats-cell${lowCoverage ? ' seamstats-cell-warn' : ''}`}>
          <i>意图覆盖</i>
          <b>{stats.intentDeclared}/{stats.totalSeams} · {percentOf(stats.intentCoverage)}</b>
        </span>
        <span className="seamstats-cell">
          <i>花式转场</i>
          <b>{stats.fancyCount} 条 · {percentOf(stats.fancyRatio)}</b>
        </span>
        <span className="seamstats-cell">
          <i>声音桥</i>
          <b>J×{stats.audioBridgeJ} · L×{stats.audioBridgeL}</b>
        </span>
        <span className="seamstats-cell">
          <i>跨镜元素</i>
          <b>{stats.carryOverUsed} 条 · {percentOf(stats.carryOverRate)}</b>
        </span>
      </div>
      {usedIntents.length > 0 && (
        <div className="seamstats-intents">
          {usedIntents.map((intent) => (
            <span key={intent} className="seamstats-intent-chip" title={intent}>
              {SEAM_INTENT_LABELS[intent]}×{stats.intentDistribution[intent]}
            </span>
          ))}
        </div>
      )}
      {lowCoverage && (
        <p className="seamstats-warning">
          <TriangleAlert size={13} />
          意图覆盖率 {percentOf(stats.intentCoverage)}：大部分接缝未声明叙事意图，转场只是装饰而非论证——先回答两镜是什么关系（顺承/对比/因果…），再挑技法。
        </p>
      )}
    </div>
  )
}

/** 未声明意图缝的建议 chip：点击仅复制建议文本（体检对话框保持只读，不直接写数据） */
function SeamUpgradeHints({
  hints,
  copiedKey,
  onCopy,
}: {
  hints: SeamUpgradeHint[]
  copiedKey: string
  onCopy: (key: string, text: string) => void
}) {
  if (hints.length === 0) return null
  return (
    <div className="seam-upgrade">
      <div className="seam-upgrade-head">
        <strong>意图建议</strong>
        <span>依据前后两镜的叙事角色推断，点击 chip 复制建议文本，粘进对应镜头的运动设计</span>
      </div>
      <div className="seam-upgrade-list">
        {hints.map((hint) => {
          const key = `upgrade-${hint.seamIndex}`
          return (
            <button
              key={key}
              type="button"
              className="seam-upgrade-chip"
              title={hint.reason}
              onClick={() => onCopy(key, hint.copyText)}
            >
              <Lightbulb size={12} />
              <span>第 {hint.seamIndex + 1} 缝（镜 {hint.seamIndex + 1}→{hint.seamIndex + 2}）</span>
              <b>建议 {hint.intentLabel}（{hint.intent}）</b>
              {copiedKey === key ? <em>已复制</em> : <Copy size={11} />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** 主体交接链概览：镜号 + 该镜主体，实线青色=交接完好，虚线橙色=断链 */
function HeroChainStrip({ chain }: { chain: HeroChain }) {
  if (!chain.hasSeamData) {
    return (
      <div className="seamchain seamchain-empty">
        <strong>主体交接链</strong>
        <span>在镜头的运动设计里配置 carryOver，把上一镜的主角交接给下一镜——每一时刻画面主体只有一个，元素靠交接活过接缝。</span>
      </div>
    )
  }
  return (
    <div className="seamchain">
      <div className="seamchain-head">
        <strong>主体交接链</strong>
        <span>实线＝主体交接完好（hero 有 carryOver 承接）· 虚线＝断链（悬停查看原因）</span>
      </div>
      <div className="seamchain-strip">
        {chain.nodes.map((node, index) => (
          <Fragment key={node.shotId || node.shotIndex}>
            {index > 0 && (
              <span
                className={`seamchain-link seamchain-link-${chain.links[index - 1].status}`}
                title={chain.links[index - 1].note}
              >
                <MoveRight size={14} />
              </span>
            )}
            <span className="seamchain-node" title={HERO_SOURCE_LABELS[node.heroSource]}>
              <i>{String(node.shotIndex + 1).padStart(2, '0')}</i>
              <b className={node.hero ? undefined : 'seamchain-unnamed'}>{node.hero || '未声明'}</b>
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

export function SeamLintDialog({ projectId, open, onClose }: Props) {
  const [issues, setIssues] = useState<SeamLintIssue[] | null>(null)
  const [chain, setChain] = useState<HeroChain | null>(null)
  const [stats, setStats] = useState<SeamStats | null>(null)
  const [upgradeHints, setUpgradeHints] = useState<SeamUpgradeHint[]>([])
  const [error, setError] = useState('')
  const [nonce, setNonce] = useState(0)
  const [copiedKey, setCopiedKey] = useState('')

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setIssues(null)
    setChain(null)
    setStats(null)
    setUpgradeHints([])
    setError('')
    setCopiedKey('')
    api.lintSeams(projectId)
      .then((data) => {
        if (cancelled) return
        const payload = data as SeamLintResponse
        setIssues(payload.issues)
        setChain(payload.chain ?? null)
        setStats(payload.stats ?? null)
        setUpgradeHints(payload.upgradeHints ?? [])
      })
      .catch((caught) => { if (!cancelled) setError(caught instanceof Error ? caught.message : '体检失败') })
    return () => { cancelled = true }
  }, [open, projectId, nonce])

  const countOf = (level: SeamLintLevel) => issues?.filter((issue) => issue.level === level).length ?? 0
  const errorCount = countOf('error')
  const warningCount = countOf('warning')
  const infoCount = countOf('info')
  const summary = error
    ? '体检请求失败'
    : issues === null
      ? '正在体检接缝…'
      : issues.length === 0
        ? '全部接缝通过校验。'
        : `${errorCount} 个错误 · ${warningCount} 个警告 · ${infoCount} 个提示（违规不阻断生成，仅供修缝参考）`

  const copySuggestion = async (key: string, suggestion: string) => {
    if (await copyText(suggestion)) setCopiedKey(key)
  }

  const whereOf = (issue: SeamLintIssue) => {
    if (issue.seamIndex >= 0) return `第 ${issue.seamIndex + 1} 缝（镜 ${issue.seamIndex + 1}→${issue.seamIndex + 2}）`
    if (issue.shotIndex !== undefined) return `第 ${issue.shotIndex + 1} 镜（镜头级）`
    return '全片预算'
  }

  return (
    <Dialog open={open} title="接缝体检" onClose={onClose} wide>
      <div className="seam-lint-body">
        <div className="seam-lint-toolbar">
          <p className="seam-lint-summary">{summary}</p>
          <Button icon={<RefreshCw size={14} />} onClick={() => setNonce((value) => value + 1)}>重新体检</Button>
        </div>
        {error && <p className="form-error">{error}</p>}
        {stats && <SeamStatsStrip stats={stats} />}
        {chain && <HeroChainStrip chain={chain} />}
        <SeamUpgradeHints hints={upgradeHints} copiedKey={copiedKey} onCopy={copySuggestion} />
        {issues !== null && issues.length === 0 && !error && (
          <div className="lint-pass">
            <CheckCircle2 size={20} />
            <strong>全部接缝通过体检</strong>
            <span>已检查矢量守恒、切点灰区、花式转场预算、叠化时长、声桥错位、carry 元素契约、主体唯一与主体交接链、zoom 目标、预设引用有效性与蒙太奇节奏（意图单调/花式连发/放大链/声桥机会/爆点音效锚点），未发现问题。</span>
          </div>
        )}
        {issues !== null && issues.length > 0 && SEAM_LINT_LEVEL_ORDER.map((level) => {
          const items = issues
            .map((issue, index) => ({ issue, key: `${issue.rule}-${issue.seamIndex}-${index}` }))
            .filter(({ issue }) => issue.level === level)
          if (items.length === 0) return null
          return (
            <section key={level} className="lint-group">
              <h3 className="lint-group-title">{SEAM_LINT_LEVEL_LABELS[level]} · {items.length}</h3>
              <ul className="lint-issue-list">
                {items.map(({ issue, key }) => (
                  <li key={key} className={`lint-issue lint-issue-${issue.level}`}>
                    <LevelBadge level={issue.level} />
                    <div className="lint-issue-main">
                      <span className="lint-issue-where">{whereOf(issue)}</span>
                      <p className="lint-issue-message">{issue.message}</p>
                      {issue.suggestion && (
                        <div className="lint-suggestion">
                          <p>{issue.suggestion}</p>
                          <Button
                            className="lint-copy"
                            icon={<Copy size={13} />}
                            title="复制建议文本，粘贴进对应镜头的画面提示词"
                            onClick={() => copySuggestion(key, issue.suggestion ?? '')}
                          >
                            {copiedKey === key ? '已复制' : '复制修复建议'}
                          </Button>
                        </div>
                      )}
                      <span className="lint-issue-rule">{issue.rule}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </Dialog>
  )
}
