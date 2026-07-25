import type { Project, Shot } from '@/lib/contracts'
import type { NarrativeRole, ProblemKind } from '@/lib/science/schemas'
import { NARRATIVE_ROLE_LABELS, SCIENCE_AUDIENCE_LABELS } from '@/lib/science/schemas'

/**
 * 发布测验与讲解包(纯函数零 IO):fablezhidao 模式 7「提案与讲解」/ 模式 8「测验」的创作者转译。
 *
 * 模式 8 原义:「解释不了变更 = 不拥有这段代码,满分才合并」。转译到创作者场景:
 * 发布前,创作者应能脱稿回答自己视频的灵魂三问——开头承诺了什么(hook)、结论一句话是什么(payoff)、
 * 观众带走什么(promise)。答不出不是记忆问题,而是片子结构问题:作者本人都说不出的钩子与结论,
 * 观众更不可能替你提炼出来。buildShipQuiz 从项目实际内容(brief / shots[].scriptText / science 契约字段)
 * 拼装 6-10 道自测题,每题附 selfCheckHint 指明去哪几镜核对;数据贫瘠时降级出题(至少三道核心题),绝不抛错。
 *
 * 模式 7 原义:交付物要让「和你一样无知的人」快速理解、让「专家」看到你已考虑过他们预期的失败点。
 * buildExplainerPack 生成可直接转发给合作者/朋友的 markdown 讲解包:TL;DR 帮无知者一分钟进入状况,
 * 情绪链与分章概要给出全片骨架,「我已经考虑过的失败点」把体检维度(开场速度/结尾闭环/风格统一/事实核查)
 * 亮给专家,结尾三问分别引导无知者与专家给出可执行的反馈。数据不足的节整节省略,绝不输出空标题。
 *
 * 全部函数为确定性纯函数:无 IO、无时钟、无随机;同一 Project 输入永远得到逐字节相同的输出。
 */

export interface QuizItem {
  id: string
  question: string
  whyItMatters: string
  source: 'hook' | 'payoff' | 'structure' | 'audience' | 'promise'
  selfCheckHint: string
}

export interface ShipQuiz {
  items: QuizItem[]
  passRule: string
  failMeaning: string
}

export interface ExplainerPack {
  markdown: string
}

/** 题数上限:超过 10 题自测会退化成走过场,题库按重要度排列后截断 */
const QUIZ_MAX_ITEMS = 10
/** 题面引用台词的默认截断长度(字符):足够认出是哪句话,又不至于把答案整句抄进题面 */
const SNIPPET_CHARS = 24

/** 叙事角色 → 观众应有的情绪(讲解包情绪链用;刻度语感对齐 lib/emotion-arc.ts 的段标签) */
const ROLE_EMOTION: Record<NarrativeRole, string> = {
  hook: '好奇被点燃',
  problem: '认知被问住',
  explain: '拨云见日',
  analogy: '会心一笑',
  evidence: '将信将疑转为信服',
  summary: '顿悟落定',
  cta: '跃跃欲试',
}

/** problem 角色按子类型细分情绪(科学契约 problemKind:提问/异常/误解纠正) */
const PROBLEM_KIND_EMOTION: Record<ProblemKind, string> = {
  question: '被问住',
  anomaly: '惊讶「怎么会」',
  misconception: '自信被动摇',
}

const GENERATION_LABELS: Record<Shot['generationMethod'], string> = {
  codex: 'Codex 动效',
  'gpt-image': 'GPT 生图',
  'svg-gen': 'SVG 矢量',
  remotion: 'Remotion',
  hyperframes: 'HyperFrames',
  manual: '手动',
  custom: '自定义',
  tts: 'TTS',
}

const MEDIA_LABELS: Record<Shot['mediaType'], string> = {
  image: '图片',
  video: '视频',
  motion: '动效',
  manual: '手动',
}

// ---------------------------------------------------------------------------
// 工具
// ---------------------------------------------------------------------------

/** 折叠空白后按字符截断(CJK 安全),超长补中文省略号 */
function snippet(text: string, limit = SNIPPET_CHARS): string {
  const collapsed = text.replace(/\s+/g, ' ').trim()
  const chars = [...collapsed]
  return chars.length <= limit ? collapsed : `${chars.slice(0, limit).join('')}……`
}

function padSequence(sequence: number): string {
  return String(sequence).padStart(2, '0')
}

function shotRef(shot: Shot): string {
  return `第 ${padSequence(shot.sequence)} 镜`
}

function formatShotSeconds(durationSec: number): string {
  return `${Number(durationSec.toFixed(2))}s`
}

function formatTotalSeconds(totalSec: number): string {
  const total = Math.round(totalSec)
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return minutes ? `${minutes} 分 ${String(seconds).padStart(2, '0')} 秒` : `${seconds} 秒`
}

// ---------------------------------------------------------------------------
// 项目素材摘要:测验与讲解包共用的一次性抽取
// ---------------------------------------------------------------------------

interface ProjectDigest {
  /** 按 sequence 升序的浅拷贝,不改动传入项目 */
  shots: Shot[]
  totalSec: number
  /** 钩子镜:显式 hook 角色优先,否则首镜兜底 */
  hookShot: Shot | undefined
  /** 结论镜(测验兜底链):最后一个 summary 角色镜 → 最后一个有台词的镜 → 末镜 */
  payoffShot: Shot | undefined
  /** 显式标了 summary 角色的收束镜:讲解包「一句话结论」只认它与 keyTakeaway,不用兜底镜(避免把提问句当结论) */
  summaryShot: Shot | undefined
  ctaShot: Shot | undefined
  /** 导演显式标 high 能量档的镜头(情绪峰值题的核对锚点) */
  peakShots: Shot[]
  analogyShot: Shot | undefined
  analogyText: string
  refutationShot: Shot | undefined
  misconception: string
  openLoops: string[]
  gapClosedShots: Shot[]
  topic: string
  keyTakeaway: string
  /** 受众中文标签;项目未写 science 时为空串(出题走「先定观众」降级话术) */
  audienceLabel: string
}

function digestProject(project: Project): ProjectDigest {
  const shots = [...project.shots].sort((a, b) => a.sequence - b.sequence)
  const totalSec = shots.reduce((sum, shot) => sum + shot.durationSec, 0)

  const findRole = (role: NarrativeRole): Shot | undefined =>
    shots.find((shot) => shot.science?.narrativeRole === role)
  const findLastRole = (role: NarrativeRole): Shot | undefined => {
    for (let i = shots.length - 1; i >= 0; i -= 1) {
      if (shots[i].science?.narrativeRole === role) return shots[i]
    }
    return undefined
  }
  const findLastScripted = (): Shot | undefined => {
    for (let i = shots.length - 1; i >= 0; i -= 1) {
      if (shots[i].scriptText.trim() !== '') return shots[i]
    }
    return undefined
  }

  const summaryShot = findLastRole('summary')
  const payoffShot = summaryShot ?? findLastScripted() ?? (shots.length ? shots[shots.length - 1] : undefined)
  const analogyShot = shots.find(
    (shot) => shot.science !== undefined && (shot.science.narrativeRole === 'analogy' || shot.science.analogy.trim() !== ''),
  )
  const refutationShot = shots.find((shot) => (shot.science?.refutation ?? '').trim() !== '')
  const misconceptionShot = shots.find((shot) => shot.science?.problemKind === 'misconception')
  const misconception =
    (project.science?.misconceptions ?? []).map((item) => item.trim()).find((item) => item !== '') ??
    (misconceptionShot && misconceptionShot.scriptText.trim() !== '' ? misconceptionShot.scriptText : '')

  return {
    shots,
    totalSec,
    hookShot: findRole('hook') ?? (shots.length ? shots[0] : undefined),
    payoffShot,
    summaryShot,
    ctaShot: findRole('cta'),
    peakShots: shots.filter((shot) => shot.energy === 'high'),
    analogyShot,
    analogyText: analogyShot ? analogyShot.science?.analogy.trim() || analogyShot.scriptText : '',
    refutationShot,
    misconception,
    openLoops: (project.science?.openLoops ?? []).map((item) => item.trim()).filter((item) => item !== ''),
    gapClosedShots: shots.filter((shot) => shot.science?.gapClosed === true),
    topic: project.science?.topic.trim() ?? '',
    keyTakeaway: project.science?.keyTakeaway.trim() ?? '',
    audienceLabel: project.science ? SCIENCE_AUDIENCE_LABELS[project.science.audience] : '',
  }
}

// ---------------------------------------------------------------------------
// 发布测验:灵魂三问(hook/payoff/promise)+ 结构与观众题
// ---------------------------------------------------------------------------

/**
 * 从项目实际内容生成 6-10 道发布前自测题。
 *
 * 题库三核心源:
 * - payoff「一句话转述」:对照结论镜台词与 keyTakeaway——说不出=全片没有单一主张;
 * - hook「承诺与兑现」:引用钩子镜台词问承诺内容与兑现镜号——答不出=标题党结构;
 * - promise「观众带走什么」:对照 cta 镜/keyTakeaway——答不出=只有信息堆放没有交付。
 * 外加 structure(峰值位置/三镜取舍/删一镜断什么/误解替代解释)与 audience(开场 3 秒/类比失效边界)。
 * 有素材的题引用素材原文并把核对位置写进 selfCheckHint;素材缺失的题降级为「先补数据再自测」话术,不抛错。
 */
export function buildShipQuiz(project: Project): ShipQuiz {
  const digest = digestProject(project)
  const items: QuizItem[] = []

  // ---- 核心题 1 · payoff:一句话转述 ----
  const payoffQuote =
    digest.payoffShot && digest.payoffShot.scriptText.trim()
      ? `（对照${shotRef(digest.payoffShot)}的结论句「${snippet(digest.payoffShot.scriptText)}」）`
      : ''
  const payoffHintParts: string[] = []
  if (digest.payoffShot && digest.payoffShot.scriptText.trim()) {
    payoffHintParts.push(`打开${shotRef(digest.payoffShot)}逐字核对结论句`)
  }
  if (digest.keyTakeaway) payoffHintParts.push(`对照科学契约 keyTakeaway：「${snippet(digest.keyTakeaway)}」`)
  items.push({
    id: 'payoff-one-liner',
    source: 'payoff',
    question: `如果朋友只给你一句话的时间转述《${project.title}》，你脱稿说出的那句话是什么？${payoffQuote}`,
    whyItMatters:
      '一句话转述是理解的最小单位：作者本人说不出口，说明全片没有单一主张，观众更提炼不出来——这是结构问题，不是记忆问题。',
    selfCheckHint: payoffHintParts.length
      ? `${payoffHintParts.join('；')}。`
      : '全片还没有一句可引用的结论台词，科学契约也没写 keyTakeaway——先补结论镜再自测。',
  })

  // ---- 核心题 2 · hook:承诺与兑现 ----
  const hookQuote =
    digest.hookShot && digest.hookShot.scriptText.trim() ? `用「${snippet(digest.hookShot.scriptText)}」` : ''
  items.push({
    id: 'hook-promise-kept',
    source: 'hook',
    question: digest.hookShot
      ? `开头${shotRef(digest.hookShot)}${hookQuote}向观众承诺了什么？这个承诺在第几镜被兑现？`
      : '你的开头向观众承诺了什么？打算在第几镜兑现？（项目还没有镜头——先把承诺写在纸上，再据此写第 1 镜。）',
    whyItMatters:
      '开头 3 秒是你和观众签的契约：说不清承诺了什么、在哪一镜兑现，就是标题党结构，完播率会替观众投票。',
    selfCheckHint: digest.hookShot
      ? `逐字重读${shotRef(digest.hookShot)}的台词，把「承诺」写成一句话；${
          digest.gapClosedShots.length
            ? `再核对标了 gapClosed 的镜头（${digest.gapClosedShots.map(shotRef).join('、')}）是否真正回应了它`
            : '顺着往后逐镜找兑现点——找不到就是承诺悬空'
        }。`
      : '给第 1 镜写台词时，把这句承诺放进前 3 秒。',
  })

  // ---- 核心题 3 · promise:观众带走什么 ----
  let promiseQuote = ''
  if (digest.ctaShot && digest.ctaShot.scriptText.trim()) {
    promiseQuote = `（对照${shotRef(digest.ctaShot)}的行动引导「${snippet(digest.ctaShot.scriptText)}」）`
  } else if (digest.keyTakeaway) {
    promiseQuote = `（科学契约写下的核心收获是「${snippet(digest.keyTakeaway)}」——不看契约你还说得出吗？）`
  }
  const promiseHintParts: string[] = []
  if (digest.ctaShot && digest.ctaShot.scriptText.trim()) {
    promiseHintParts.push(`核对${shotRef(digest.ctaShot)}的台词是否把这件事说得具体到「今天就能做」`)
  }
  if (digest.keyTakeaway) promiseHintParts.push('对照 keyTakeaway 是否与你的答案是同一件事')
  items.push({
    id: 'promise-takeaway',
    source: 'promise',
    question: `观众看完 24 小时后，还能做到或还能复述的那一件事是什么？${promiseQuote}`,
    whyItMatters:
      '视频的存在理由是观众离开时比进来时多会一件事；答不出=这支片只是信息的堆放，没有完成交付。',
    selfCheckHint: promiseHintParts.length
      ? `${promiseHintParts.join('；')}。`
      : `全片没有行动引导镜（cta），科学契约也没写 keyTakeaway——${
          project.brief.trim() ? `从简介「${snippet(project.brief)}」里把它挖出来，或` : ''
        }承认这件事还不存在，回去补。`,
  })

  // ---- 结构题 · 情绪峰值 ----
  if (digest.shots.length) {
    const peakQuote = digest.peakShots.length
      ? `（你在${digest.peakShots.map(shotRef).join('、')}标了 high 能量档——脱稿说出「为什么是那里」。）`
      : ''
    items.push({
      id: 'structure-peak',
      source: 'structure',
      question: `哪一镜是全片情绪峰值？为什么放在那个位置而不是更早或更晚？${peakQuote}`,
      whyItMatters:
        '观众对全片的记忆约等于峰值与结尾的均值（峰终定律）；说不出峰值为何在那里，它就是随机落点而不是设计。',
      selfCheckHint: digest.peakShots.length
        ? `对照 ${digest.peakShots.map(shotRef).join('、')} 的台词与能量标注，检查峰值前是否有蓄力、峰值后是否留了消化拍。`
        : '时间线上还没有镜头标 high 能量档——先逐镜标注能量（calm/low/medium/high）再回答，或承认全片没有峰。',
    })
  }

  // ---- 观众题 · 开场 3 秒 ----
  if (digest.shots.length) {
    const first = digest.shots[0]
    const firstQuote = first.scriptText.trim() ? `开口第一句是「${snippet(first.scriptText)}」` : '第 1 镜还没有台词'
    items.push({
      id: 'audience-first-3s',
      source: 'audience',
      question: `${digest.audienceLabel ? `你的目标观众是「${digest.audienceLabel}」` : '你的目标观众是谁'}——开场 3 秒（${shotRef(first)}，${firstQuote}）他们为什么不划走？`,
      whyItMatters:
        '「为什么不划走」只能用观众自己的动机回答，不能用「我做得很用心」回答；答不出说明你还没站到观众那一侧。',
      selfCheckHint: `按${digest.audienceLabel || '目标观众'}的语速朗读${shotRef(first)}台词并掐表 3 秒，检查钩子事件是否已经发生${
        digest.audienceLabel ? '' : '；科学契约还没写受众（audience），先定观众再回答'
      }。`,
    })
  }

  // ---- 结构题 · 三镜取舍(短片没得舍,≥4 镜才有取舍空间) ----
  if (digest.shots.length >= 4) {
    const anchorRefs = [
      ...new Set([digest.hookShot, digest.payoffShot].filter((shot): shot is Shot => shot !== undefined).map(shotRef)),
    ]
    items.push({
      id: 'structure-keep-three',
      source: 'structure',
      question: `全片共 ${digest.shots.length} 镜——如果平台只给三分之一时长、只能保留 3 个镜头，你留哪 3 个？`,
      whyItMatters: '三镜取舍逼你指认全片的承重墙：哪一镜都舍不得＝没有主次，观众同样分不清哪句是重点。',
      selfCheckHint: `${anchorRefs.join('与')}（钩子/结论）若不在你的三选之内，说明开头或结尾只是装饰；再看落选的镜头明天敢不敢真删。`,
    })
  }

  // ---- 结构题 · 删一镜断什么(取中段台词最长的镜:信息密度最高,最能暴露 And-Then 注水) ----
  if (digest.shots.length >= 3) {
    const middles = digest.shots.slice(1, -1)
    let cutShot = middles[0]
    for (const shot of middles) {
      if ([...shot.scriptText.trim()].length > [...cutShot.scriptText.trim()].length) cutShot = shot
    }
    const cutIndex = digest.shots.indexOf(cutShot)
    const prevShot = digest.shots[cutIndex - 1]
    const nextShot = digest.shots[cutIndex + 1]
    const cutQuote = cutShot.scriptText.trim() ? `「${snippet(cutShot.scriptText)}」` : ''
    items.push({
      id: 'structure-cut-one',
      source: 'structure',
      question: `把${shotRef(cutShot)}${cutQuote}整镜删掉，前后哪条线索会断？如果答案是「都不断」，它凭什么留在片子里？`,
      whyItMatters:
        '相邻镜头应当是因果或转折（But/Therefore），而不是「然后」（And Then）；删了也不断的镜头就是注水。',
      selfCheckHint: `连读${shotRef(prevShot)}和${shotRef(nextShot)}的台词，验证跳过${shotRef(cutShot)}后是否依旧连贯。`,
    })
  }

  // ---- 结构题 · 误解与替代解释 ----
  if (digest.misconception) {
    items.push({
      id: 'structure-misconception',
      source: 'structure',
      question: `你要打掉的直觉误解是「${snippet(digest.misconception)}」——哪一镜把它打掉？给出的替代解释是什么？`,
      whyItMatters:
        '误解纠正的价值全在替代解释：只说「不是这样」而不给「其实是这样」，观众会带着认知空洞离场。',
      selfCheckHint: digest.refutationShot
        ? `对照${shotRef(digest.refutationShot)}的替代解释（refutation）：「${snippet(digest.refutationShot.science?.refutation ?? '')}」。`
        : '逐镜找给出替代解释的台词——找不到就是只拆不建，回炉。',
    })
  }

  // ---- 核心补充 · hook:开放缺口逐条闭合 ----
  if (digest.openLoops.length) {
    items.push({
      id: 'hook-open-loops',
      source: 'hook',
      question: `你在全片打开了 ${digest.openLoops.length} 个信息缺口（第一个是「${snippet(digest.openLoops[0])}」）——每一个都闭合了吗？分别在第几镜？`,
      whyItMatters: '打开不闭合的缺口是对好奇心的透支：观众记住的不是知识，而是被吊了胃口的恼怒。',
      selfCheckHint: digest.gapClosedShots.length
        ? `对照科学契约 openLoops 与标了 gapClosed 的镜头（${digest.gapClosedShots.map(shotRef).join('、')}），一条缺口对一镜闭合。`
        : '当前没有任何镜头标记 gapClosed——逐条缺口找到闭合镜；找不到的，删钩子或补解释。',
    })
  }

  // ---- 观众题 · 类比失效边界 ----
  if (digest.analogyShot) {
    items.push({
      id: 'audience-analogy-limit',
      source: 'audience',
      question: `你在${shotRef(digest.analogyShot)}用了类比「${snippet(digest.analogyText)}」——它帮观众跨过哪个难点？推到什么程度会失效、把观众带偏？`,
      whyItMatters: '类比是给无知者的桥、给专家的靶：作者说不出失效边界，专家就会在评论区替你说。',
      selfCheckHint: `对照${shotRef(digest.analogyShot)}的台词与 science.analogy 字段，把类比推到极端，找出它开始撒谎的位置。`,
    })
  }

  return {
    items: items.slice(0, QUIZ_MAX_ITEMS),
    passRule:
      '三道核心题（hook / payoff / promise）任何一题答不出＝结构问题：回炉重写对应镜头，而不是背下答案；三道核心题全部脱稿答出、其余题能对照 selfCheckHint 自证，才算通过、才允许发布。',
    failMeaning:
      '答不出不是记忆问题，是片子结构问题——最了解这支片的你都说不出的钩子、结论与收获，观众更不可能替你说出来。此时项目还没准备好发布：先修结构，再回来重考。',
  }
}

// ---------------------------------------------------------------------------
// 讲解包:可直接转发的 markdown(帮无知者快速进入,让专家看到失败点已被考虑)
// ---------------------------------------------------------------------------

/**
 * 生成可直接发给合作者/朋友征求意见的 markdown 讲解包。
 * 节结构:TL;DR → 情绪链 → 分章概要 → 已考虑的失败点 → 反馈引导三问;
 * 每一节都以「有数据才输出」为准入——贫瘠项目自动跳过整节,不输出空标题。
 */
export function buildExplainerPack(project: Project): ExplainerPack {
  const digest = digestProject(project)
  const sections: string[] = []

  sections.push(`# 《${project.title}》讲解包`)
  sections.push(
    '> 给还没看片的朋友：读完 TL;DR 与分章概要即可进入状况；给愿意挑刺的行家：「我已经考虑过的失败点」在后面，欢迎补刀。',
  )

  // ---- TL;DR:题目/时长恒有,结论/观众/简介有数据才列 ----
  const tldrBullets: string[] = [`- **题目**：${digest.topic || project.title}`]
  if (digest.shots.length) {
    tldrBullets.push(`- **时长**：约 ${formatTotalSeconds(digest.totalSec)}（${digest.shots.length} 镜，${project.aspectRatio}）`)
  }
  // 一句话结论只认 keyTakeaway 与显式 summary 镜:兜底镜可能是提问句,当结论会误导读者
  const oneLiner = digest.keyTakeaway || (digest.summaryShot ? snippet(digest.summaryShot.scriptText, 60) : '')
  if (oneLiner) tldrBullets.push(`- **一句话结论**：${oneLiner}`)
  if (digest.audienceLabel) tldrBullets.push(`- **目标观众**：${digest.audienceLabel}`)
  if (project.brief.trim()) tldrBullets.push(`- **简介**：${snippet(project.brief, 80)}`)
  sections.push(['## TL;DR', '', ...tldrBullets].join('\n'))

  // ---- 情绪链:从各镜叙事角色推断;没有任何镜头标角色时整节省略 ----
  const emotionNodes: Array<{ emotion: string; ref: string }> = []
  for (const shot of digest.shots) {
    const science = shot.science
    if (!science) continue
    const emotion =
      science.narrativeRole === 'problem' && science.problemKind
        ? PROBLEM_KIND_EMOTION[science.problemKind]
        : ROLE_EMOTION[science.narrativeRole]
    const last = emotionNodes[emotionNodes.length - 1]
    if (last && last.emotion === emotion) continue
    emotionNodes.push({ emotion, ref: shotRef(shot) })
  }
  if (emotionNodes.length) {
    sections.push(
      [
        '## 这支视频想让你感到什么',
        '',
        emotionNodes.map((node) => `${node.emotion}（${node.ref}）`).join(' → '),
        '',
        '（情绪链由各镜叙事角色推断；看片时感受若对不上，请直说断在第几镜。）',
      ].join('\n'),
    )
  }

  // ---- 分章概要:每镜一行,讲什么(台词)+怎么讲(画面) ----
  if (digest.shots.length) {
    const chapterLines = digest.shots.map((shot) => {
      const roleLabel = shot.science ? NARRATIVE_ROLE_LABELS[shot.science.narrativeRole] : ''
      const head = `**第 ${padSequence(shot.sequence)} 镜${roleLabel ? ` · ${roleLabel}` : ''} · ${formatShotSeconds(shot.durationSec)}**`
      const what = shot.scriptText.trim() ? `讲「${snippet(shot.scriptText, 40)}」` : '（台词待补）'
      const how = shot.visualPrompt.trim() ? `画面：${snippet(shot.visualPrompt, 30)}` : '（画面待补）'
      return `- ${head}：${what}｜${how}`
    })
    sections.push(['## 分章概要', '', ...chapterLines].join('\n'))
  }

  // ---- 已考虑的失败点:开场速度/结尾闭环/风格统一恒可算(有镜头即有数据),事实核查依赖 science ----
  const failureLines: string[] = []
  if (digest.shots.length) {
    const first = digest.shots[0]
    const firstIsHook = first.science?.narrativeRole === 'hook'
    failureLines.push(
      `- **开场够不够快**：${
        first.durationSec <= 5
          ? `${shotRef(first)}${formatShotSeconds(first.durationSec)}${firstIsHook ? '，且已标注钩子角色' : ''}，开场事件压在 5 秒生死线内。`
          : `${shotRef(first)}长 ${formatShotSeconds(first.durationSec)}，超过 5 秒生死线——若前 3 秒没有钩子事件，观众最先从这里流失。`
      }`,
    )

    const last = digest.shots[digest.shots.length - 1]
    const lastRoleLabel = last.science ? NARRATIVE_ROLE_LABELS[last.science.narrativeRole] : ''
    let ending = lastRoleLabel
      ? `末镜${shotRef(last)}角色为「${lastRoleLabel}」`
      : `末镜${shotRef(last)}未标注叙事角色`
    if (digest.openLoops.length) {
      const matched = digest.gapClosedShots.length >= digest.openLoops.length
      ending += `；全片声明 ${digest.openLoops.length} 个信息缺口，标记 gapClosed 的镜头 ${digest.gapClosedShots.length} 个${
        matched ? '' : '——数量对不上，发布前逐条核对'
      }`
    }
    failureLines.push(`- **结尾是否闭环**：${ending}。`)

    const methodLabels = [...new Set(digest.shots.map((shot) => GENERATION_LABELS[shot.generationMethod]))]
    const mediaLabels = [...new Set(digest.shots.map((shot) => MEDIA_LABELS[shot.mediaType]))]
    failureLines.push(
      `- **风格是否统一**：${
        methodLabels.length > 1
          ? `${methodLabels.length} 种生成方式混用（${methodLabels.join(' + ')}）——风格漂移高发区，验收时逐镜对照风格锁`
          : `全片单一生成方式（${methodLabels[0]}），风格漂移风险低`
      }；媒介：${mediaLabels.join(' / ')}。`,
    )

    const scienceShots = digest.shots.filter((shot) => shot.science !== undefined)
    if (scienceShots.length) {
      const verified = scienceShots.filter((shot) => shot.science?.factCheck === 'verified').length
      const disputed = scienceShots.filter((shot) => shot.science?.factCheck === 'disputed').length
      const sourceCount = scienceShots.reduce((sum, shot) => sum + (shot.science?.sources.length ?? 0), 0)
      failureLines.push(
        `- **事实是否核过**：${verified}/${scienceShots.length} 镜已核实，信源共 ${sourceCount} 条${
          disputed ? `；${disputed} 镜标记「有争议」——发布前必须裁决` : ''
        }。`,
      )
    }
  }
  if (failureLines.length) {
    sections.push(['## 我已经考虑过的失败点', '', ...failureLines].join('\n'))
  }

  // ---- 反馈引导三问:①帮无知者自查入门 ②请专家补刀失败点 ③要一个具体的反应位置 ----
  const hasChapters = digest.shots.length > 0
  const hasFailures = failureLines.length > 0
  sections.push(
    [
      '## 看完请帮我回答这三个问题',
      '',
      `1. （替还没看片的你）只读上面的 TL;DR${hasChapters ? ' 和分章概要' : ''}，你能一句话说出这片讲什么吗？说不出来是我的结构问题，请直说卡在哪。`,
      hasFailures
        ? '2. （替内行的你）「我已经考虑过的失败点」里，我最该担心而看起来没担心的是哪一条？'
        : '2. （替内行的你）以你的经验，这个方案最可能在哪里翻车？',
      hasChapters
        ? '3. （替所有观众）分章概要里哪一镜你最想快进？直接报镜号，不用客气。'
        : '3. （替所有观众）看完上面的信息，你最担心正片哪里会无聊？',
    ].join('\n'),
  )

  sections.push('> 本讲解包由分镜工作台自动生成：所有引文均来自项目分镜数据，与工作台内容同源。')

  return { markdown: `${sections.join('\n\n')}\n` }
}
