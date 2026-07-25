'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, CircleX, HeartPulse, TriangleAlert } from 'lucide-react'
import type { Project, ShotEnergy } from '@/lib/contracts'
import {
  assignShotEmotions,
  EMOTION_ARC_TEMPLATES,
  lintEmotionCurve,
  type EmotionCurveFinding,
  type ShotEmotionState,
} from '@/lib/emotion-arc'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/methodology.css'

type Props = {
  project: Project
  open: boolean
  onClose: () => void
  /** 一键把弧线建议的能量档写回各镜 shot.energy（key=shotId） */
  onApplyEnergy: (updates: Record<string, ShotEnergy>) => void
}

const ENERGY_LABELS: Record<ShotEmotionState['energy'], string> = { calm: '静', medium: '中', high: '高' }
const SOUND_VALENCE_LABELS: Record<ShotEmotionState['soundValence'], string> = {
  bright: '明亮（大调）',
  neutral: '悬置',
  dark: '沉暗（小调）',
}
const COLOR_DIRECTION_LABELS: Record<ShotEmotionState['colorDirection'], string> = {
  'warm-up': '转暖',
  'cool-down': '转冷',
  saturate: '增饱和',
  desaturate: '降饱和',
  hold: '保持',
}

/** 效价着色：负=红系、零=灰、正=绿系（图上一眼分正负） */
function valenceColor(valence: number): string {
  if (valence >= 1) return '#1d7a52'
  if (valence >= 0) return '#7fae98'
  if (valence <= -1) return '#c24d4d'
  return '#d99a6c'
}

/** 情绪弧线：选模板 → 逐镜双轴状态与四路建议 → 六规则体检；能量档可一键回写 shot.energy */
export function EmotionArcDialog({ project, open, onClose, onApplyEnergy }: Props) {
  const [templateId, setTemplateId] = useState(EMOTION_ARC_TEMPLATES[0].id)
  const [applied, setApplied] = useState(false)

  const template = EMOTION_ARC_TEMPLATES.find((item) => item.id === templateId) ?? EMOTION_ARC_TEMPLATES[0]
  const states = useMemo(
    () => (project.shots.length ? assignShotEmotions(template.id, project.shots.length) : []),
    [template.id, project.shots.length],
  )
  const findings = useMemo(
    () => lintEmotionCurve(states, project.shots.map((shot) => shot.durationSec)),
    [states, project.shots],
  )

  const applyEnergy = () => {
    const updates: Record<string, ShotEnergy> = {}
    project.shots.forEach((shot, index) => {
      const state = states[index]
      if (state) updates[shot.id] = state.energy
    })
    onApplyEnergy(updates)
    setApplied(true)
  }

  const findingRow = (finding: EmotionCurveFinding, index: number) => (
    <li key={`${finding.code}-${index}`} className={`mth-finding mth-finding-${finding.level}`}>
      <span className={`mth-badge mth-badge-${finding.level}`}>
        {finding.level === 'error' ? <CircleX size={13} /> : <TriangleAlert size={13} />}
        {finding.level === 'error' ? '错误' : '警告'}
      </span>
      <div className="mth-finding-main">
        <span className="mth-finding-where">
          {finding.shotIndexes?.length ? `镜头 ${finding.shotIndexes.map((i) => String(i + 1).padStart(2, '0')).join('、')}` : '全片'}
          <b>{finding.code}</b>
        </span>
        <p className="mth-finding-detail">{finding.message}</p>
      </div>
    </li>
  )

  return (
    <Dialog open={open} title="情绪弧线" onClose={onClose} wide>
      <div className="mth-body">
        <p className="mth-hint">
          能量曲线管「快慢强弱」（唤醒轴），情绪弧线补上「好恶悲喜」（效价轴）：同为高能，欢快弹跳与警报急停在能量上等高、情绪上一正一负。
          选一条弧线模板，把每镜的双轴状态翻译成能量档 / 情绪风格 / 声音档位 / 色彩方向四路建议。
        </p>
        <div className="emo-template-row">
          <label>
            弧线模板
            <select value={templateId} onChange={(event) => { setTemplateId(event.target.value); setApplied(false) }}>
              {EMOTION_ARC_TEMPLATES.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
          <span className="emo-template-meta">
            形状「{template.shape}」 · 适合：{template.suitedFor} · 时长带：{template.durationBand}
          </span>
        </div>

        {project.shots.length === 0 && <p className="mth-hint">项目还没有镜头——先生成脚本再规划情绪弧线。</p>}

        {states.length > 0 && (
          <>
            <div className="emo-chart" role="img" aria-label="逐镜效价曲线（点高=情绪正向，点色=正负）">
              {states.map((state, index) => (
                <div key={index} className="emo-chart-col" title={`镜头 ${index + 1} · ${state.label} · V=${state.valence} A=${state.arousal}`}>
                  <div className="emo-chart-track">
                    <span className="emo-chart-zero" />
                    <span
                      className="emo-chart-dot"
                      style={{ bottom: `${((state.valence + 2) / 4) * 100}%`, background: valenceColor(state.valence) }}
                    />
                  </div>
                  <span className="emo-chart-idx">{index + 1}</span>
                </div>
              ))}
            </div>

            <div className="emo-table-wrap">
              <table className="emo-table">
                <thead>
                  <tr>
                    <th>#</th><th>弧线段</th><th>效价 V</th><th>唤醒 A</th><th>能量档</th><th>情绪风格</th><th>声音</th><th>色彩方向</th>
                  </tr>
                </thead>
                <tbody>
                  {states.map((state, index) => (
                    <tr key={index}>
                      <td className="num">{String(index + 1).padStart(2, '0')}</td>
                      <td>{state.label}</td>
                      <td className="num">{state.valence}</td>
                      <td className="num">{state.arousal}</td>
                      <td><span className={`emo-pill emo-pill-${state.energy}`}>{ENERGY_LABELS[state.energy]}</span></td>
                      <td>{state.moodStyleId}</td>
                      <td>{state.soundStage} · {SOUND_VALENCE_LABELS[state.soundValence]}</td>
                      <td>{COLOR_DIRECTION_LABELS[state.colorDirection]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="emo-actions">
              <Button variant="primary" icon={<HeartPulse size={15} />} onClick={applyEnergy}>
                把能量档回写到全部镜头
              </Button>
              {applied && <span className="interview-merged">已回写 {states.length} 镜的 energy，能量曲线体检立即可见</span>}
              <span className="mth-hint">情绪风格与声音/色彩方向为参考建议：换风格请到「应用风格」，声音编排见「音效编织」。</span>
            </div>

            {findings.length === 0 ? (
              <div className="mth-pass">
                <CheckCircle2 size={20} />
                <strong>情绪曲线体检通过</strong>
                <span>已检查情绪平线、象限覆盖、负峰终、峰终收顶、双轴锁死与无谷红线，未发现问题。</span>
              </div>
            ) : (
              <section className="mth-group">
                <h3 className="mth-group-title">曲线体检 · {findings.length}</h3>
                <ul className="mth-finding-list">{findings.map(findingRow)}</ul>
              </section>
            )}
          </>
        )}
      </div>
      <footer className="mth-footnote">效价 V∈[−2,+2] · 唤醒 A∈[1,5] · 末镜收正不收顶（V∈[+0.5,+1.5]）· 谷深换峰高</footer>
    </Dialog>
  )
}
