'use client'

import { useMemo, useState } from 'react'
import { ClipboardCopy, Download } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import { buildExplainerPack, buildShipQuiz, type QuizItem } from '@/lib/ship-quiz'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/methodology.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
}

type Tab = 'quiz' | 'pack'

const SOURCE_LABELS: Record<QuizItem['source'], string> = {
  hook: '钩子',
  payoff: '结论',
  promise: '带走',
  structure: '结构',
  audience: '观众',
}

/** 发布测验与讲解包：「解释不了数据 = 不拥有这支视频」——发布前脱稿自测 + 可转发的讲解包（lib/ship-quiz 纯函数） */
export function ShipQuizDialog({ project, open, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('quiz')
  const [copied, setCopied] = useState(false)

  const quiz = useMemo(() => buildShipQuiz(project), [project])
  const pack = useMemo(() => buildExplainerPack(project), [project])

  const copyPack = async () => {
    try {
      await navigator.clipboard.writeText(pack.markdown)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.alert('复制失败，请手动全选下方文本复制')
    }
  }

  const downloadPack = () => {
    const blob = new Blob([pack.markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${project.title}-讲解包.md`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Dialog open={open} title="发布测验与讲解包" onClose={onClose} wide>
      <div className="mth-body">
        <div className="quiz-tabs" role="tablist" aria-label="发布测验与讲解包">
          <button type="button" role="tab" aria-selected={tab === 'quiz'} className={tab === 'quiz' ? 'active' : ''} onClick={() => setTab('quiz')}>
            发布测验 {quiz.items.length} 题
          </button>
          <button type="button" role="tab" aria-selected={tab === 'pack'} className={tab === 'pack' ? 'active' : ''} onClick={() => setTab('pack')}>
            讲解包（可转发）
          </button>
        </div>

        {tab === 'quiz' && (
          <>
            <p className="quiz-rule">{quiz.passRule}</p>
            <ol className="quiz-list">
              {quiz.items.map((item) => (
                <li key={item.id} className="quiz-item">
                  <div className="quiz-item-head">
                    <p className="quiz-question">{item.question}</p>
                    <span className="quiz-source">{SOURCE_LABELS[item.source]}</span>
                  </div>
                  <p className="quiz-why">{item.whyItMatters}</p>
                  <details>
                    <summary>先脱稿作答，再展开自查提示</summary>
                    <p className="quiz-hint-body">{item.selfCheckHint}</p>
                  </details>
                </li>
              ))}
            </ol>
            <p className="quiz-fail">{quiz.failMeaning}</p>
          </>
        )}

        {tab === 'pack' && (
          <>
            <p className="mth-hint">
              讲解包帮「还没看片的朋友」一分钟进入状况，把「我已经考虑过的失败点」亮给行家补刀。全部引文来自项目分镜数据，与工作台同源。
            </p>
            <div className="quiz-pack-actions">
              <Button icon={<ClipboardCopy size={15} />} onClick={() => void copyPack()}>{copied ? '已复制' : '复制 Markdown'}</Button>
              <Button icon={<Download size={15} />} onClick={downloadPack}>下载 .md</Button>
            </div>
            <pre className="quiz-pack-pre">{pack.markdown}</pre>
          </>
        )}
      </div>
      <footer className="mth-footnote">三道核心题（钩子/结论/带走）任一答不出＝结构问题——回炉重写对应镜头，而不是背答案</footer>
    </Dialog>
  )
}
