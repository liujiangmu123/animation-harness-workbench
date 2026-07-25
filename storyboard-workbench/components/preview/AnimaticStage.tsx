'use client'

import { Fragment, type CSSProperties, type RefObject } from 'react'
import type { AspectRatio, AssetVersion, NarrationWord, Shot } from '@/lib/contracts'
import { activeWordIndex } from '@/lib/animatic/timeline'

const RATIO: Record<AspectRatio, number> = { '16:9': 16 / 9, '9:16': 9 / 16, '1:1': 1, '4:3': 4 / 3, '4:5': 4 / 5 }
const KEN_BURNS_MAX = 0.06

/** 相邻拉丁词/数字之间需要补空格防粘连（与 narration-store 的 splitPhrases 同判定） */
function needsSpace(prev: string, next: string): boolean {
  return /[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(next)
}

/** 词级字幕：按词级时间戳逐词高亮当前词（卡拉OK式，字幕文本以配音词表为准） */
function WordSubtitle({ words, localMs }: { words: NarrationWord[]; localMs: number }) {
  const active = activeWordIndex(words, localMs)
  return (
    <div className="animatic-subtitle">
      <span>
        {words.map((word, index) => (
          <Fragment key={index}>
            {index > 0 && needsSpace(words[index - 1].text, word.text) && ' '}
            <em className={`animatic-subtitle-word ${index === active ? 'is-active' : ''}`}>{word.text}</em>
          </Fragment>
        ))}
      </span>
    </div>
  )
}

function SafeOverlay({ aspect }: { aspect: AspectRatio }) {
  if (aspect === '9:16') {
    return (
      <div className="animatic-safe" aria-hidden>
        <div className="animatic-safe-zone animatic-safe-top"><span>标题安全区 10%</span></div>
        <div className="animatic-safe-zone animatic-safe-bottom"><span>字幕/进度区 18%</span></div>
        <div className="animatic-safe-zone animatic-safe-right"><span>操作栏 15%</span></div>
      </div>
    )
  }
  return (
    <div className="animatic-safe" aria-hidden>
      <div className="animatic-safe-action"><span>动作安全区（四周 5%）</span></div>
    </div>
  )
}

export function AnimaticStage({
  shot,
  shotIndex,
  asset,
  mediaUrl,
  localTime,
  duration,
  aspect,
  subtitleOn,
  safeOn,
  videoRef,
  words,
}: {
  shot: Shot
  shotIndex: number
  asset: AssetVersion | undefined
  mediaUrl: string | null
  localTime: number
  duration: number
  aspect: AspectRatio
  subtitleOn: boolean
  safeOn: boolean
  videoRef: RefObject<HTMLVideoElement | null>
  /** 配音词级时间戳（有则逐词高亮，无则回退整句） */
  words?: NarrationWord[]
}) {
  const sequenceLabel = String(shot.sequence).padStart(2, '0')
  const progress = duration > 0 ? Math.min(1, Math.max(0, localTime / duration)) : 0
  const subtitleWords = subtitleOn && words && words.length > 0 ? words : null
  const subtitle = subtitleOn ? shot.scriptText.trim() : ''
  const prompt = shot.visualPrompt.trim()
  return (
    <div className={`animatic-stageport ${aspect === '9:16' ? 'is-portrait' : ''}`}>
      <div
        className="animatic-stage"
        style={{ '--animatic-ar': String(RATIO[aspect]) } as CSSProperties}
        role="img"
        aria-label={`镜头 ${sequenceLabel} 画面预览`}
      >
        {asset && mediaUrl && asset.kind === 'image' && (
          <img
            className="animatic-media"
            src={mediaUrl}
            alt={`镜头 ${sequenceLabel} 素材`}
            style={{ transform: `scale(${(1 + KEN_BURNS_MAX * progress).toFixed(4)})` }}
          />
        )}
        {asset && mediaUrl && asset.kind !== 'image' && (
          <video key={shot.id} ref={videoRef} className="animatic-media" src={mediaUrl} muted playsInline preload="metadata" />
        )}
        {!asset && (
          <div className={`animatic-placeholder ${shotIndex % 2 === 0 ? 'is-dark' : 'is-light'}`}>
            <strong>{sequenceLabel}</strong>
            <em>{shot.rollType === 'a-roll' ? 'A-ROLL' : 'B-ROLL'}</em>
            {prompt && <p>{prompt.slice(0, 60)}{prompt.length > 60 ? '…' : ''}</p>}
            <span className="animatic-placeholder-flag">未生成素材</span>
          </div>
        )}
        {safeOn && <SafeOverlay aspect={aspect} />}
        {subtitleWords ? (
          <WordSubtitle words={subtitleWords} localMs={localTime * 1000} />
        ) : (
          subtitle && <div className="animatic-subtitle"><span>{subtitle}</span></div>
        )}
      </div>
    </div>
  )
}
