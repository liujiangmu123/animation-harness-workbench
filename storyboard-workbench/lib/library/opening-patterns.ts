/**
 * 冷开场模式库（Opening Patterns）：把《黄金三秒开场工程》报告 §3 的 14 张冷开场模式卡
 * 编码为机器可读常量表——观众 0-3 秒内看到的画面、元素、动作、声音、文字的逐毫秒编排。
 * 依据：docs/research/2026-07-20-黄金三秒开场工程.md（开场三秒宪法 + §3 模式库）：
 * - 宪法一：首帧是一张海报（firstFrame 字段承载）
 * - 宪法二：首个视觉事件 ≤500ms=15 帧（timeline 编排纪律）
 * - 宪法三：motion-first，静帧+旁白=冷启动（每卡首帧自带 motion onset 或保活呼吸）
 * - 宪法五：首句 ≤14 字（firstLineTemplates 全部达标）
 * - 宪法六：0.5s 内有声音事件（soundOpening；卡 14 的静默是报告明示的有意违例）
 * 四型钩子映射：反直觉→卡 1/9/11，悬念→卡 2/8/12/14，数字→卡 3/7，画面→卡 4/5/13；卡 6/10 为人称/情绪扩展。
 * presetId 全部取自 lib/library/motion-seeds.ts 的 BUILTIN_MOTION_PRESETS 真实 id（含扩展包）。
 * 纯数据零 IO；消费方：脚本生成器注入开场约束、开场体检（lib/opening-lint.ts）的修复建议。
 */

export interface OpeningTimelineEvent {
  /** 事件时刻：相对镜头第 0 帧的毫秒数，0-3000（30fps 下 0.5s=15 帧、3s=90 帧） */
  atMs: number
  /** visual=画面/元素状态；motion=元素动画与镜头运动；sound=声音事件（人声/音效/BGM/刻意静默）；text=台词与字卡文案进入 */
  channel: 'visual' | 'motion' | 'sound' | 'text'
  description: string
  /** 运动预设 id，必须真实存在于 BUILTIN_MOTION_PRESETS */
  presetId?: string
  /** 音效类型，对齐 SfxCueSchema.type 词表（whoosh/pop/tick/impact/riser/ding/rumble/shimmer/custom） */
  sfxType?: string
}

export interface OpeningPattern {
  /** 模式卡 id（open- 前缀，与报告 §3 逐卡一致） */
  id: string
  name: string
  /** 一句话：这个开场制造什么感觉 */
  intent: string
  suitedTopics: string[]
  /** 首帧海报律（宪法一）：主体可辨、构图有张力、静音可读 */
  firstFrame: { subject: string; composition: string; mustHave: string[]; forbidden: string[] }
  /** 0-3000ms 逐事件编排，按 atMs 非降序：0ms 首帧态 → ≤500ms 首个视觉/运动事件与首声 → ~800-1500ms 首句/字卡 → 2000-3000ms 承诺确认或换挡预告 */
  timeline: OpeningTimelineEvent[]
  /** 2-3 条中文首句模板，口播字数 ≤14（宪法五）；{X} 为占位槽 */
  firstLineTemplates: string[]
  /** 首个声音的进入方式与时刻（宪法六：≤500ms；卡 14 的 800ms 为有意违例） */
  soundOpening: { description: string; atMs: number }
  /** 翻车风险（报告各卡「翻车风险」条目） */
  risks: string[]
}

export const OPENING_PATTERNS: OpeningPattern[] = [
  // ── 卡 01 误区处刑（反直觉断言）──
  {
    id: 'open-myth-bust',
    name: '误区处刑',
    intent: '制造「我一直想错了？」的被冒犯式好奇——误概念先行打开缺口（Muller d≈0.8）',
    suitedTopics: ['健康谣言', '物理直觉误区', '生活常识误区'],
    firstFrame: {
      subject: '误区的可视化本体——观众「以为对」的那个画面',
      composition: '居中大占比（主体占画面 60-80%），已带保活呼吸，留顶部字幕安全区',
      mustHave: ['误区主体单一可辨（剪影测试可过）', '保活呼吸防死帧', '顶部字幕安全区'],
      forbidden: ['正确答案提前露出', 'logo/片头动画', '全景空镜铺陈'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：误区主体居中大占比、已带呼吸保活——观众「以为对」的画面即海报', presetId: 'amb-breathing' },
      { atMs: 0, channel: 'sound', description: '人声 0 帧起读首句「你以为…」' },
      { atMs: 200, channel: 'motion', description: '误区主体弹性放大落位（motion onset 抢注意）', presetId: 'ent-pop-scale' },
      { atMs: 800, channel: 'text', description: '字卡「你以为{X}」关键词弹出——静音观众的钩子载体', presetId: 'txt-keyword-pop' },
      { atMs: 1800, channel: 'motion', description: '读到「其实」时划掉替换/红叉撞拍（冲击提前 100ms 预载）', presetId: 'txt-strike-replace' },
      { atMs: 1800, channel: 'sound', description: '玻璃裂/错误提示音与划叉同帧撞拍', sfxType: 'impact' },
      { atMs: 2500, channel: 'visual', description: '「其实{Y}」新主体滑入，误区-真相并置，缺口全开', presetId: 'ent-slide-fade' },
    ],
    firstLineTemplates: ['你以为{X}，其实{Y}。', '{X}根本不是因为{Y}。', '你以为流汗是在降温？'],
    soundOpening: { description: '人声 0 帧起；读到「其实」处玻璃裂/错误提示音与划叉同帧', atMs: 0 },
    risks: [
      'X 是稻草人误区（观众根本不这么以为）→ 傲慢感+评论区反噬',
      'Y 无背书 → 标题党感',
      '误区必须来自 ProjectScience.misconceptions 的真实条目',
    ],
  },
  // ── 卡 02 具体谜题（悬念提问）──
  {
    id: 'open-riddle',
    name: '具体谜题',
    intent: '用具体可答的反差问题制造「必须知道答案」的张力——泛泛悬念已失效，具体谜题仍硬',
    suitedTopics: ['现象有强反差的题材', '答案可交付的工程/科学之谜', 'B站中长视频'],
    firstFrame: {
      subject: '谜题主体的反常细节特写（如飞机圆窗的窗角）',
      composition: '特写景别、画面已在缓推，反常处位于视觉焦点',
      mustHave: ['反常细节可辨', '画面 0 帧已在推（cam-push-in）'],
      forbidden: ['泛泛全景/建立镜', '与谜题无关的装饰元素', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：谜题主体的反常细节特写——谜面即海报' },
      { atMs: 0, channel: 'motion', description: '镜头 0 帧起缓推——「逼近答案」的张力', presetId: 'cam-push-in' },
      { atMs: 0, channel: 'sound', description: '人声 0 帧起抛出具体问句' },
      { atMs: 500, channel: 'sound', description: '低频 riser 从 0.5s 铺入垫住问句', sfxType: 'riser' },
      { atMs: 700, channel: 'text', description: '核心名词字卡弹出（与读出词同步，提前 300ms 预载）', presetId: 'txt-keyword-pop' },
      { atMs: 1900, channel: 'sound', description: '问号落点一记轻 tick，riser 到位', sfxType: 'tick' },
      { atMs: 2200, channel: 'text', description: '代价句进入：「方窗户摔死过 56 人」式的具体 stakes' },
    ],
    firstLineTemplates: ['为什么{X}明明{A}，却{B}？', '为什么飞机窗户必须是圆的？', '{X}为什么偏偏{反常}？'],
    soundOpening: { description: '人声 0 帧起；低频 riser 0.5s 铺入；问号落点一记轻 tick', atMs: 0 },
    risks: [
      '问题泛化（「你有没有想过」式）→ 三年掉 12pp 的失效区',
      '片尾不答 → 信任破产（gapClosed 必须闭环）',
    ],
  },
  // ── 卡 03 数字暴击 ──
  {
    id: 'open-number-shock',
    name: '数字暴击',
    intent: '用一个读出来就震的数字瞬间抬高赌注——惊人数字型 CTR 比提问式高 34%',
    suitedTopics: ['数据密集题材', '生物/天文量级', '财经数据'],
    firstFrame: {
      subject: '巨号数字本体（已在滚动中）',
      composition: '数字占画面 1/3 以上、深底高对比，主体图形在数字侧后方',
      mustHave: ['数字具体到位数', '深底高对比配色', '数字 0 帧已在滚'],
      forbidden: ['一屏两个数字（瞬脱互杀）', '模糊量词（很多/上亿）', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：巨号数字占画面 1/3 以上、已在滚动，深底高对比' },
      { atMs: 0, channel: 'motion', description: '数字 0 帧起滚（滚动 400-1200ms 与读数同步）', presetId: 'dat-number-roll' },
      { atMs: 0, channel: 'sound', description: '滚动 tick 连击 0 帧起——数字滚动本身就是声音事件', sfxType: 'tick' },
      { atMs: 900, channel: 'motion', description: '数字落定+强调脉冲', presetId: 'emp-accent-pulse' },
      { atMs: 900, channel: 'sound', description: '落定一记重音', sfxType: 'impact' },
      { atMs: 1000, channel: 'text', description: '人声进入给反差参照物（弱 J-cut：先闻 tick 再闻人声）' },
      { atMs: 2200, channel: 'visual', description: '参照物图形弹性放大并置——数字读出量级', presetId: 'ent-pop-scale' },
      { atMs: 2900, channel: 'text', description: '「为什么」缺口句起——换挡预告' },
    ],
    firstLineTemplates: ['{数字}，{反差参照物}。', '你体内每秒发生{数字}次碰撞。', '{数字}，这只是一秒内的事。'],
    soundOpening: { description: '滚动 tick 连击 0 帧起，0.9s 落定重音；人声 1.0s 进（弱 J-cut）', atMs: 0 },
    risks: [
      '数字不具体（「很多/上亿」）判废',
      '无参照物读不出量级',
      '一屏两个数字=互相残杀（注意瞬脱）',
    ],
  },
  // ── 卡 04 爆点前置（结果先行）──
  {
    id: 'open-payoff-first',
    name: '爆点前置',
    intent: '把全片最贵画面前置，先给震撼再欠解释——结果前置观看时长占比 58.2% 全框架最高',
    suitedTopics: ['工程奇观', '实验演示', '自然奇观', '过程壮观的题材'],
    firstFrame: {
      subject: '全片最贵画面的运动中段主体',
      composition: '主体大占比、取最高速那一段（不是起点不是终点），画面自带运动',
      mustHave: ['素材本身在运动（motion onset 内生）', '爆点强度足以撑住承诺'],
      forbidden: ['从头播起的完整过程', '讲解人铺垫开场', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：全片最贵画面的运动中段（最高速那一段，不是起点或终点）' },
      { atMs: 0, channel: 'sound', description: '现场音/爆点音效 0 帧先声夺人，BGM 同步起', sfxType: 'impact' },
      { atMs: 400, channel: 'motion', description: '素材本身的运动持续推进——首帧即动，motion onset 内生' },
      { atMs: 800, channel: 'motion', description: '急推爆点细节撞拍（替代式：ent-impact-frame 冲击帧定格 2-4 帧再炸开）', presetId: 'cam-crash-zoom' },
      { atMs: 800, channel: 'sound', description: 'BGM 重拍与 crash-zoom 同帧捆绑', sfxType: 'rumble' },
      { atMs: 1500, channel: 'text', description: '人声第一句短问句：「这不是特效。」——旁白后置' },
      { atMs: 2500, channel: 'visual', description: '悬置：画面继续、答案扣留' },
      { atMs: 3000, channel: 'text', description: '换挡预告：切「几小时前」或原理入口' },
    ],
    firstLineTemplates: ['这不是特效。', '它为什么会{反常动作}？', '你现在看到的，全是真的。'],
    soundOpening: { description: '现场音/爆点音效 0 帧先声夺人，BGM 重拍与 0.8s crash-zoom 同帧；人声 1.5s 后进', atMs: 0 },
    risks: [
      '爆点强度不足 → 透支信任（后面更没得看）',
      '忘记解释「怎么来的」→ 缺口未接管，3 秒后无理由续看',
    ],
  },
  // ── 卡 05 动作中段（in medias res）──
  {
    id: 'open-mid-action',
    name: '动作中段',
    intent: '无铺垫掐进动作中段，用「正在发生」的时态抓人——动作中段开场 3 秒留存 +47%',
    suitedTopics: ['有现场感/过程感素材的题材', '可动画化过程', '实拍混剪'],
    firstFrame: {
      subject: '进行到一半的动作瞬间（手已伸出/物体飞到中途）',
      composition: '动作中段截取、带运动模糊感，主体在画面动线上',
      mustHave: ['动作时态是「进行中」', '3 秒内给最小上下文的余地'],
      forbidden: ['动作起点或结束态', '建立镜/全景铺陈', '伪造现场感的违和动画'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：动作进行到一半的瞬间（手已伸出/物体飞到中途），带运动模糊感' },
      { atMs: 0, channel: 'sound', description: '同期声/环境音 0 帧起（风声/机械声）——「正在发生」的时态靠声音交付', sfxType: 'rumble' },
      { atMs: 400, channel: 'motion', description: '主体拖影甩入落位（替代式：cam-whip-pan 甩到主体）', presetId: 'ent-smear-in' },
      { atMs: 600, channel: 'motion', description: '落位跟随重叠缓冲——甩入后的余势收束', presetId: 'emp-overlap-settle' },
      { atMs: 1000, channel: 'text', description: '第一句：惊呼或状态陈述（「慢下来！」）' },
      { atMs: 2000, channel: 'text', description: '最小上下文进入（这是什么/在哪）——3 秒内必须给最小定位' },
      { atMs: 2900, channel: 'text', description: '悬念句：「它接下来会…」' },
    ],
    firstLineTemplates: ['慢下来！', '别碰它——', '我现在在{反常地点}。'],
    soundOpening: { description: '同期声/环境音 0 帧起，比旁白早——现场音自带「正在发生」的时态', atMs: 0 },
    risks: [
      '上下文给太晚 → 茫然而非好奇（3 秒内必须给最小定位）',
      '动画题材伪造「现场感」违和',
    ],
  },
  // ── 卡 06 第二人称点名 ──
  {
    id: 'open-second-person',
    name: '第二人称点名',
    intent: '把 stakes 直接安在观众自己身上，产生切身警觉——个性化原理 d=0.79',
    suitedTopics: ['人体/健康', '食品', '手机等日常物件', '睡眠与日常习惯'],
    firstFrame: {
      subject: '观众的日常物/身体部位特写（手机/眼睛/一杯水）',
      composition: '镜头正对、如同观众自己的视角，特写景别',
      mustHave: ['「你」真实指涉观众（受众匹配）', '特写正对镜头'],
      forbidden: ['与观众无关的「你」（骚扰感）', '全景空镜', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：观众的日常物/身体部位特写，镜头正对如同观众自己的视角' },
      { atMs: 0, channel: 'motion', description: '镜头缓推 0 帧起——逼近感', presetId: 'cam-push-in' },
      { atMs: 0, channel: 'sound', description: '人声 0 帧起「此刻，你的…」；心跳/环境音低铺', sfxType: 'rumble' },
      { atMs: 800, channel: 'motion', description: '关键部位视线脉冲高亮', presetId: 'emp-gaze-pulse' },
      { atMs: 1000, channel: 'text', description: '关键词字卡「{X}正在{反常动作}」弹出——静音可读双轨', presetId: 'txt-keyword-pop' },
      { atMs: 1800, channel: 'motion', description: '反常动作动画化强调', presetId: 'emp-pulse' },
      { atMs: 2800, channel: 'text', description: '缺口句：「但你从没注意过」' },
    ],
    firstLineTemplates: ['此刻，你的{X}正在{反常动作}。', '你的{X}每天骗你{数字}次。', '现在，你体内正有{事件}。'],
    soundOpening: { description: '人声 0 帧起；心跳/环境音低铺（与「你的身体」语义绑定）', atMs: 0 },
    risks: [
      '「你」与观众无关（受众错配时是骚扰）',
      '连续多片同模式 → 狼来了效应',
    ],
  },
  // ── 卡 07 倒计时压力 ──
  {
    id: 'open-countdown',
    name: '倒计时压力',
    intent: '用可视化时间压力制造「来不及了」的紧迫感——时限即缺口',
    suitedTopics: ['时限/过程类', '化学反应', '生存极限', '系统崩溃倒计时'],
    firstFrame: {
      subject: '倒计时环/数字（已在走）',
      composition: '计时器占主视觉，被计时主体在环内或侧方',
      mustHave: ['计时 0 帧已在走', '时限对应真实事件'],
      forbidden: ['假倒计时（到点没事发生）', '静止的计时器', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：倒计时环/数字占主视觉、已在走，被计时主体在环内或侧方' },
      { atMs: 0, channel: 'motion', description: '进度环 0 帧起走', presetId: 'dat-progress-ring' },
      { atMs: 0, channel: 'sound', description: '秒针 tick 0 帧起——节拍器化的焦虑', sfxType: 'tick' },
      { atMs: 300, channel: 'text', description: '人声宣告时限：「{N} 秒后，{不可逆事件}」' },
      { atMs: 500, channel: 'text', description: '事件名逐字打出', presetId: 'txt-typewriter-beat' },
      { atMs: 1500, channel: 'visual', description: '被计时主体升起入场', presetId: 'ent-rise' },
      { atMs: 2500, channel: 'visual', description: '环走到 1/3 处——真实时间压力可视（承诺确认）' },
    ],
    firstLineTemplates: ['{N}秒后，{不可逆事件}。', '十秒后，这块金属会消失。', '留给{X}的时间不多了。'],
    soundOpening: { description: '秒针 tick 0 帧起（节拍器化的焦虑）；人声 0.3s 进', atMs: 0 },
    risks: [
      '倒计时是假的（到点没事发生）→ 信任破产',
      'tick 声过密盖过人声',
    ],
  },
  // ── 卡 08 尺度蒙太奇 ──
  {
    id: 'open-scale-montage',
    name: '尺度蒙太奇',
    intent: '逐级放大尺度，让观众体感「这事比想象的大」——Veritasium 熵/Kurzgesagt 模式',
    suitedTopics: ['宇宙尺度', '微观世界', '时间尺度题材'],
    firstFrame: {
      subject: '最小尺度的起点画面（一个分子/一粒沙）',
      composition: '画面已动、构图预留「拉远」余量（同心缩放的锚点居中）',
      mustHave: ['起点尺度可辨', '拉远余量（同心构图）'],
      forbidden: ['三跳超过 3 个视觉层级（运动主体超预算）', '乱切非同构画面（尺度感断裂）'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：最小尺度的起点画面（一个分子/一粒沙）已动，构图预留拉远余量' },
      { atMs: 0, channel: 'motion', description: '镜头逐级拉远 0 帧启动', presetId: 'cam-pull-back' },
      { atMs: 0, channel: 'sound', description: '人声 0 帧起宣告「支配一切的规则」' },
      { atMs: 1000, channel: 'motion', description: '第一跳：分子→物体，同构无限缩放', presetId: 'trn-infinite-zoom' },
      { atMs: 1000, channel: 'sound', description: '第一跳上行 whoosh——尺度跳变的听觉锚', sfxType: 'whoosh' },
      { atMs: 1400, channel: 'text', description: '首句字幕完整落位——静音可读双轨，静音刷也接得到钩子' },
      { atMs: 2000, channel: 'motion', description: '第二跳：物体→城市/星球（每跳必须同心缩放）', presetId: 'trn-infinite-zoom' },
      { atMs: 2000, channel: 'sound', description: '第二跳上行 whoosh', sfxType: 'whoosh' },
      { atMs: 3000, channel: 'text', description: '第三跳到宇宙级+stakes 句：「甚至决定时间的方向」' },
    ],
    firstLineTemplates: ['它支配着从{微观}到{宏观}的一切。', '这粒{X}，和宇宙同守一条规则。', '从一粒沙，到整个宇宙。'],
    soundOpening: { description: '人声 0 帧起；每级放大一记上行 whoosh（尺度跳变的听觉锚）', atMs: 0 },
    risks: [
      '三跳超过 3 个视觉层级 → 运动主体超预算（宪法八）',
      '每跳必须同构（同心缩放），乱切=尺度感断裂',
    ],
  },
  // ── 卡 09 视觉悖论（违和并置）──
  {
    id: 'open-visual-paradox',
    name: '视觉悖论',
    intent: '给一个纯视觉自明的不可能画面，逼观众怀疑眼睛——抖音口径含悖论开场点击率 28.6%',
    suitedTopics: ['反直觉物理', '材料奇观', '生物奇观'],
    firstFrame: {
      subject: '违背常理的画面本体（结果态已成立，如钢球浮在水上）',
      composition: '单主体、干净背景、高色彩对比（抖音口径首帧对比度 >65%）',
      mustHave: ['悖论纯视觉自明（不靠文字解释）', '单主体高对比'],
      forbidden: ['演变化过程（必须直接给结果态）', 'AI 生成画面的物理错误', '靠字幕才成立的悖论'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：违背常理的画面已经成立（直接给结果态），单主体、干净背景、高色彩对比' },
      { atMs: 0, channel: 'sound', description: '错位音效 0 帧起：视觉与声音故意不匹配（巨物+轻音）', sfxType: 'pop' },
      { atMs: 300, channel: 'motion', description: '违和运动本体：重物落地却反常轻——运动本身携带悖论（弹性违和可换 emp-squash-pop）', presetId: 'ent-weight-drop' },
      { atMs: 500, channel: 'text', description: '人声进入：「它不该存在。」' },
      { atMs: 1500, channel: 'motion', description: '镜头绕主体多角度环视——证明非造假', presetId: 'cam-kanada-pers' },
      { atMs: 2500, channel: 'text', description: '缺口句：「但它每天都在发生」' },
    ],
    firstLineTemplates: ['{它}不该存在。', '你看到的是真的。', '{它}不该发生，但每天都在发生。'],
    soundOpening: { description: '错位音效 0 帧起（巨物配轻音的故意不匹配）；人声 0.5s 进', atMs: 0 },
    risks: [
      '悖论靠文字解释才成立 → 失败（必须纯视觉自明）',
      'AI 生成画面的物理错误会被当成「这就是假的」',
    ],
  },
  // ── 卡 10 危险/代价开场 ──
  {
    id: 'open-stakes-warning',
    name: '危险代价开场',
    intent: '用真实代价与数字压出不安，再承诺出口——负面词每个 +2.3% CTR（A 级证据）',
    suitedTopics: ['安全科普', '健康风险', '工程事故'],
    firstFrame: {
      subject: '危险源特写（不展示后果画面——后果留给台词）',
      composition: '画面压暗、单点聚光，危险源居焦点',
      mustHave: ['代价数字真实可查（factCheck=verified）', '压暗聚光的光比'],
      forbidden: ['直接展示血腥/恐怖后果画面（审核风险）', '不实代价数据', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：危险源特写（后果留给台词不上画面），画面压暗、单点聚光' },
      { atMs: 0, channel: 'motion', description: '聚光压暗启动：其余画面沉下去', presetId: 'dat-spotlight-dim' },
      { atMs: 0, channel: 'sound', description: '低频 drone 0 帧起铺不安感', sfxType: 'rumble' },
      { atMs: 300, channel: 'text', description: '人声进入给数字与代价，语速放慢半档' },
      { atMs: 1500, channel: 'motion', description: '危险源脉冲高亮', presetId: 'emp-pulse' },
      { atMs: 2500, channel: 'text', description: '承诺确认：「而你今天就会碰到它」' },
    ],
    firstLineTemplates: ['每年，{N}人因为{X}丧命。', '{日常物}杀过{N}个人。', '方窗户曾摔死56人。'],
    soundOpening: { description: '低频 drone 0 帧起（不安感）；人声 0.3s 进、语速放慢半档', atMs: 0 },
    risks: [
      '恐慌营销的平台审核风险（抖音）',
      '代价不真实 → 诚实性护栏崩（须 factCheck=verified）',
      '全片阴沉 → 3 秒后必须给「但有办法」的转折预告',
    ],
  },
  // ── 卡 11 全员答错（误概念剧场）──
  {
    id: 'open-everyone-wrong',
    name: '全员答错',
    intent: '让观众先自信作答再集体翻车，缺口从「我也错了」打开——误概念先行 d≈0.8',
    suitedTopics: ['人人自信却答错的常识题', '误概念密集的教学题材'],
    firstFrame: {
      subject: '3-4 个答题角色/气泡（静态站位待发）',
      composition: '角色群横排或弧形站位，顶部预留提问字卡位',
      mustHave: ['问题人人会答（有代入）', '角色 ≤4 个（MOT 预算）'],
      forbidden: ['气泡同帧齐动（违反错峰纪律）', '问题太难无代入', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：3-4 个答题角色已在场（静态站位留呼吸保活），顶部预留提问字卡位' },
      { atMs: 0, channel: 'sound', description: '人声提问 0 帧起：一个人人会答的问题' },
      { atMs: 200, channel: 'text', description: '提问字卡文案进入顶部安全区（与人声提问同步）' },
      { atMs: 200, channel: 'motion', description: '字卡逐字打出的打字机动效——首个视觉事件压进 500ms', presetId: 'txt-typewriter-beat' },
      { atMs: 800, channel: 'motion', description: '答案气泡逐个弹出，错峰 150-300ms（0.8/1.1/1.4s 依次进）', presetId: 'cho-stagger-list' },
      { atMs: 800, channel: 'sound', description: '每个气泡一记轻 pop 音', sfxType: 'pop' },
      { atMs: 2200, channel: 'motion', description: '全部气泡统一摇头+打叉', presetId: 'emp-shake' },
      { atMs: 2200, channel: 'sound', description: '全叉一记错误提示音', sfxType: 'custom' },
      { atMs: 2900, channel: 'text', description: '「都对，但都没答到点上」——缺口句起' },
    ],
    firstLineTemplates: ['地球从太阳得到什么？', '这道题，十个人九个答错。', '{一个人人会答的问题}？'],
    soundOpening: { description: '人声提问 0 帧起；每个气泡一记轻 pop；全叉时一记错误音', atMs: 0 },
    risks: [
      '气泡同帧齐动（违反错峰纪律）',
      '问题太难 → 观众没有「我也会答」的代入，误概念先行失效',
    ],
  },
  // ── 卡 12 半程悬置（未完成过程）──
  {
    id: 'open-interrupted',
    name: '半程悬置',
    intent: '过程停在最关键一步，蔡加尼克效应吊住注意——未完成的事挂在心上',
    suitedTopics: ['过程/绘图类', '数据生长类', '装配/建造过程'],
    firstFrame: {
      subject: '进行到 60-70% 的过程画面（图表长到一半/图画到一半/装配缺最后一件）',
      composition: '过程主体居中，完成度一眼可读，缺口位置显眼',
      mustHave: ['过程 0 帧已在进行', '停点选在最关键一步前'],
      forbidden: ['从 0% 开始的完整过程', '停顿超 1s 无解释', 'logo/片头'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：进行到 60-70% 的过程画面（图表长到一半/图画到一半/装配缺最后一件）' },
      { atMs: 0, channel: 'motion', description: '描画/生长继续进行中（图表生长则换 dat-bar-grow）', presetId: 'ent-draw-on' },
      { atMs: 0, channel: 'sound', description: '过程音 0 帧起（笔触沙沙/生长 tick）', sfxType: 'tick' },
      { atMs: 1500, channel: 'motion', description: '画与声同帧骤停——静止本身成为事件（间的一拍）', presetId: 'trn-ma-beat' },
      { atMs: 1500, channel: 'sound', description: '过程音戛然而止——声音的骤停即钩子' },
      { atMs: 1800, channel: 'text', description: '人声进入：「为什么停在这？」' },
      { atMs: 2800, channel: 'text', description: '「因为下一步，教科书是错的」——缺口全开' },
    ],
    firstLineTemplates: ['差一步，{它}就{质变}。', '画到这里，所有人都会画错。', '为什么停在这？'],
    soundOpening: { description: '过程音（笔触/生长 tick）0 帧起，1.5s 与画面同帧骤停', atMs: 0 },
    risks: [
      '停顿超过 1s 无解释 → 被判卡顿',
      '过程本身无趣 → 停不停没人在乎',
    ],
  },
  // ── 卡 13 回环首帧 ──
  {
    id: 'open-loop-frame',
    name: '回环首帧',
    intent: '首末帧同构制造无缝回环，买第二遍播放——回环生效时第 1 秒留存 >100%',
    suitedTopics: ['≤60s 短片（抖音/Shorts）', '回环结构专用'],
    firstFrame: {
      subject: '与末帧同构的主体（同主体同机位，状态差一步）',
      composition: '为回环缝设计：首末帧同机位同色调，状态 A 与状态 A′ 只差一步',
      mustHave: ['首末帧同机位同色调（末帧用 ext-mask-close 反向呼应闭环）', 'BGM 乐句 loop 友好'],
      forbidden: ['靠字幕提示「再看一遍」（廉价）', '首末帧色调不一致（回环缝可见）'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：与末帧同构的画面（同主体同机位、状态差一步）——回环缝的 A 面' },
      { atMs: 0, channel: 'motion', description: '遮罩揭示入场（末帧用 ext-mask-close 反向呼应闭合）', presetId: 'ent-mask-reveal' },
      { atMs: 0, channel: 'sound', description: 'BGM 第 0 帧起拍，乐句设计为尾部可回接头部（loop 友好）' },
      { atMs: 500, channel: 'visual', description: '主体状态 A 亮相，呼吸保活接管防死帧', presetId: 'amb-breathing' },
      { atMs: 1500, channel: 'text', description: '人声宣告：「这是{X}的最后 {N} 秒」' },
      { atMs: 3000, channel: 'visual', description: '过程启动——末帧将回到状态 A 的镜像，回环闭合' },
    ],
    firstLineTemplates: ['这是{X}的最后{N}秒。', '它只剩{N}秒了。', '结局，就藏在开头里。'],
    soundOpening: { description: 'BGM 第 0 帧起拍，乐句尾部可回接头部（loop 友好）', atMs: 0 },
    risks: [
      '回环靠字幕提示（「再看一遍」）→ 廉价',
      '首末帧色调不一致 → 回环缝可见',
    ],
  },
  // ── 卡 14 沉默反差（静默大字）──
  {
    id: 'open-silence-break',
    name: '沉默反差',
    intent: '用刻意静默打断信息流的喧闹，反向夺取注意——高风险高辨识的模式打断',
    suitedTopics: ['严肃转折题材', '系列中打破自家惯性（高风险高辨识）'],
    firstFrame: {
      subject: '深底上的一行大字（≤8 字），字是唯一主体',
      composition: '深底、大字居中，极缓保活（emp-moving-hold）——不是死帧',
      mustHave: ['字 ≤8 字（静默期读得完）', '极缓保活防死帧', '对比度 ≥4.5:1'],
      forbidden: ['静默超 1s（被判「没声音/坏了」）', '字超 8 字', '系列未成熟时使用'],
    },
    timeline: [
      { atMs: 0, channel: 'visual', description: '首帧：深底+一行大字（≤8 字），字是唯一主体，带极缓保活——不是死帧', presetId: 'emp-moving-hold' },
      { atMs: 0, channel: 'motion', description: '文字从遮罩升起（定格大字势能可换 txt-tome-kanji）', presetId: 'txt-mask-rise' },
      { atMs: 0, channel: 'sound', description: '0-0.8s 刻意静默：信息流全是响的，静默即模式打断（宪法六的有意违例，仅系列成熟后偶用）' },
      { atMs: 800, channel: 'sound', description: '一记低音破入', sfxType: 'impact' },
      { atMs: 800, channel: 'text', description: '人声进入：读出或反转字卡' },
      { atMs: 2000, channel: 'visual', description: '字缩位让主体虚焦入场，常规节奏接管', presetId: 'ent-blur-focus' },
    ],
    firstLineTemplates: ['{最重的那句结论}', '它从没停过。', '一切都会消失。'],
    soundOpening: { description: '0-0.8s 刻意静默（有意违例宪法六）；0.8s 低音+人声破入', atMs: 800 },
    risks: [
      '静默超 1s → 被判「没声音/坏了」划走',
      '字超 8 字 → 静默期读不完',
      '与宪法六冲突处是有意违例，只允许在系列成熟后偶用',
    ],
  },
]

export function getOpeningPattern(id: string): OpeningPattern | undefined {
  return OPENING_PATTERNS.find((pattern) => pattern.id === id)
}
