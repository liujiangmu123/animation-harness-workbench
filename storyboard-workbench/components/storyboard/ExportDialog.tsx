'use client'

import { Fragment, useState } from 'react'
import { Download, Film, Languages } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/export.css'

const SUBTITLE_LANGS = [
  { value: 'en', label: '英文 English' },
  { value: 'ja', label: '日文 日本語' },
  { value: 'es', label: '西班牙文 Español' },
]

const EXPORT_ITEMS = [
  { format: 'zip', name: '完整项目包 ZIP', description: '打包分镜数据、全部素材与任务历史，并附带提词稿、字幕、信源清单与分镜表，可整体备份或迁移导入。' },
  { format: 'csv', name: '分镜表 CSV', description: '逐镜头列出台词、画面描述、时长与生成方式，Excel / WPS 可直接打开。' },
  { format: 'teleprompter', name: '提词稿 TXT', description: '带镜头标记的口播文稿并附参考来源，可直接粘贴进提词器 App。' },
  { format: 'srt', name: '字幕 SRT', description: '按镜头时长自动累计时间轴的标准字幕，可导入剪映 / Premiere 等剪辑软件。' },
  { format: 'sources', name: '科普信源清单 MD', description: '汇总项目与各镜头的参考信源、备注与核查状态统计，方便审稿查证。' },
  { format: 'qc-report', name: 'QC 体检报告 MD', description: '全维度体检快照：总分、各维度得分与按严重度分组的问题清单（含修复提示）。' },
  { format: 'beat-sheet', name: '节拍单 MD', description: '逐镜头台词、时长、词数与节拍表（时间/动作/目标/预设/备注），未编排会明确标注。' },
  { format: 'narration-script', name: '真人配音稿 MD', description: '按标点意群分行的可朗读文稿，逐镜头标注预计时长与语速提示，末尾附总字数总时长。' },
  { format: 'pitch', name: '提案册 HTML', description: '封面+分镜+风格规范的自包含提案文档，浏览器打开可直接打印为 PDF。' },
]

export function ExportDialog({ project, open, onClose, onRender }: { project: Project; open: boolean; onClose: () => void; onRender: (runtime: 'remotion'|'hyperframes') => void }) {
  const [subtitleLang, setSubtitleLang] = useState('en')
  const link = (format: string) => `/api/projects/${project.id}/export?format=${format}`
  return <Dialog open={open} title="导出与最终合成" onClose={onClose}>
    <div className="export-dialog">
      <h3>创作交付文件</h3>
      <div className="export-list">
        {EXPORT_ITEMS.map((item) => (
          <Fragment key={item.format}>
            <div className="export-item">
              <div className="export-item-info"><strong>{item.name}</strong><span>{item.description}</span></div>
              <a className="button button-secondary" href={link(item.format)}><Download size={15} />下载</a>
            </div>
            {item.format === 'srt' && (
              <div className="export-item">
                <div className="export-item-info">
                  <strong>翻译字幕 SRT</strong>
                  <span>逐条翻译成目标语言，时间轴与编号原样保留，适配出海分发。需配置文本模型（设置 → 文本服务）。</span>
                </div>
                <select
                  value={subtitleLang}
                  onChange={(e) => setSubtitleLang(e.target.value)}
                  aria-label="字幕目标语言"
                  style={{ flexShrink: 0, border: '1px solid var(--line)', borderRadius: 6, background: '#fff', color: 'var(--ink)', padding: '5px 8px', fontSize: 12, fontFamily: 'inherit' }}
                >
                  {SUBTITLE_LANGS.map((lang) => <option key={lang.value} value={lang.value}>{lang.label}</option>)}
                </select>
                <a className="button button-secondary" href={`${link('srt-translated')}&lang=${subtitleLang}`}><Languages size={15} />下载</a>
              </div>
            )}
          </Fragment>
        ))}
      </div>
      <h3>最终视频</h3><p>合成任务会按镜头顺序和时长生成时间线，结果保存在项目 `renders/`。</p><div className="export-grid"><Button variant="primary" icon={<Film size={15} />} onClick={() => onRender('remotion')}>Remotion 合成</Button><Button icon={<Film size={15} />} onClick={() => onRender('hyperframes')}>HyperFrames 合成</Button></div>
    </div>
  </Dialog>
}
