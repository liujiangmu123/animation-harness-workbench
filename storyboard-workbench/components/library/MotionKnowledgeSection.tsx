'use client'

import { Music2, Quote, SlidersHorizontal, Timer, TriangleAlert } from 'lucide-react'
import type { MotionPreset } from '@/lib/contracts'
import css from './motion-library.module.css'

/**
 * 判断预设是否携带任一配方卡知识字段。
 * 130 余条存量预设大多没填这些字段——全缺时整个知识区不渲染，避免空壳分区。
 */
export function hasMotionKnowledge(preset: MotionPreset): boolean {
  return Boolean(
    preset.audienceFeeling?.trim() ||
    preset.tuningNotes?.trim() ||
    (preset.knownPitfalls?.length ?? 0) > 0 ||
    preset.soundHint?.trim() ||
    typeof preset.holdRestMs === 'number',
  )
}

/**
 * 详情知识分区：展示配方卡知识工程五字段（观众感受 / 调节手感 / 已知坑 / 声音搭配 / 落定呼吸）。
 * 每个分区独立判空——缺哪个隐哪个，不出现空标题。
 */
export function MotionKnowledgeSection({ preset }: { preset: MotionPreset }) {
  if (!hasMotionKnowledge(preset)) return null
  const pitfalls = preset.knownPitfalls ?? []
  return (
    <div className={css.knowledge}>
      {Boolean(preset.audienceFeeling?.trim()) && (
        <blockquote className={css.feeling}>
          <Quote size={13} aria-hidden="true" />
          <div>
            <strong>观众感受</strong>
            <p>{preset.audienceFeeling}</p>
          </div>
        </blockquote>
      )}
      {Boolean(preset.tuningNotes?.trim()) && (
        <section className={css.knowledgeBlock}>
          <h3><SlidersHorizontal size={13} aria-hidden="true" />调节手感</h3>
          <p>{preset.tuningNotes}</p>
        </section>
      )}
      {pitfalls.length > 0 && (
        <section className={`${css.knowledgeBlock} ${css.pitfalls}`}>
          <h3><TriangleAlert size={13} aria-hidden="true" />已知坑 · {pitfalls.length} 条判例</h3>
          <ul>
            {pitfalls.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}
      {Boolean(preset.soundHint?.trim()) && (
        <section className={`${css.knowledgeBlock} ${css.sound}`}>
          <h3><Music2 size={13} aria-hidden="true" />声音搭配</h3>
          <p>{preset.soundHint}</p>
        </section>
      )}
      {typeof preset.holdRestMs === 'number' && (
        <span className={css.holdBadge} title="关键信息落定后须静止呼吸，排时间线时预留帧预算">
          <Timer size={12} aria-hidden="true" />落定后停 {preset.holdRestMs}ms
        </span>
      )}
    </div>
  )
}
