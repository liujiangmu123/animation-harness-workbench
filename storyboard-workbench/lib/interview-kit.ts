/**
 * 访谈机制（fablezhidao 模式 3「访谈 Interviews」的产品化）。
 *
 * 生成脚本前，让 AI 反过来采访创作者：brief 里没写的信息缺口，正是脚本生成后
 * 返工的源头（已知的未知——知道自己还没想清楚的部分）。本模块把"该问什么、
 * 先问什么、哪些不用问"变成纯函数机制：
 * - 该问什么：≥18 题问题库，覆盖观众前置知识 / 情绪弧线 / 开场模式 / 核心承诺 /
 *   风格气质 / 参照物 / 时长平台 / 系列归属等主题；
 * - 先问什么：archImpact=high（答案会改变脚本结构、镜头数或风格选择）排最前——
 *   对应原文"优先问那些答案会改变架构的问题"；
 * - 哪些不用问：brief/title 已交代的主题按关键词启发式跳过（局限见 answeredSignals 注释）。
 *
 * 纯函数零 IO：不读磁盘不发网络。接线到创建对话框 / 脚本生成入口不在本模块职责内
 * （那些文件正被并行会话编辑，本模块只提供机制）。
 */

export interface InterviewQuestion {
  id: string
  question: string
  /** 一句话向创作者解释：这题答了能省什么返工 */
  why: string
  /** high=答案会改变脚本结构/镜头数/风格选择；medium=改变局部内容取舍；low=只影响收尾细节 */
  archImpact: 'high' | 'medium' | 'low'
  /** 可选项（有明确档位的题给选项，降低回答成本；开放题不给） */
  options?: string[]
  /** 该题何时才值得问（文档性说明，供 UI 展示与调试，不参与裁剪逻辑） */
  appliesWhen?: string
}

interface BankEntry extends InterviewQuestion {
  /**
   * 已答信号：title/brief 中出现任一关键词即视为"创作者已经交代过"，该题跳过。
   *
   * 关键词启发式的已知局限（非语义理解，换语义模型判断是后续升级方向）：
   * - 纯子串匹配，识别不了否定句——brief 写"还没想好面向谁"也会因命中"面向"被误判为已答；
   * - 判断不了回答质量——只要出现"风格"两个字就跳过风格题，哪怕写的是"风格随意"；
   * - 中文无分词，短词可能误命中长词的一部分——因此选词一律用 ≥2 字的特征词，
   *   且不用"秒"这类单字信号（"前3秒要抓人"会误伤时长题）。
   * 取舍立场：宁可少问不重复问——重复问 brief 里已答的问题，最伤访谈可信度。
   */
  answeredSignals: string[]
}

const DURATION_QUESTION_ID = 'duration-platform'

/**
 * 问题库：按 archImpact 分块书写（high → medium → low），块内按创作决策的自然顺序。
 * buildInterview 的稳定排序会保持这份块内顺序。
 */
const QUESTION_BANK: BankEntry[] = [
  // ── high：答案会改变脚本结构 / 镜头数 / 风格选择 ──────────────────────────
  {
    id: 'audience-priors',
    question: '这支视频给谁看？他们对这个主题已经知道多少？',
    why: '观众画像定了类比深度与概念预算，先答它省掉"讲深了没人懂、讲浅了被划走"的整片台词返工。',
    archImpact: 'high',
    options: ['零基础/小学生也能看', '普通大众（听说过但说不清）', '爱好者（有基础想进阶）', '专业人士'],
    answeredSignals: ['受众', '观众', '小学生', '初中生', '高中生', '中学生', '大学生', '儿童', '小朋友', '零基础', '小白', '新手', '入门', '专业人士', '从业者', '面向', '大众'],
  },
  {
    id: 'emotional-arc',
    question: '你希望观众看完走过什么样的情绪轨迹？',
    why: '情绪弧线直接决定结构模板选型，弧线选错等于骨架装错、成稿后整片推倒重排。',
    archImpact: 'high',
    options: ['惊奇→顿悟（反直觉揭秘）', '疑惑→释然（悬念解谜）', '轻松→会心一笑（幽默陪伴）', '平静→被触动（故事共情）'],
    answeredSignals: ['情绪', '幽默', '搞笑', '轻松', '严肃', '治愈', '震撼', '感动', '共情', '悬疑'],
  },
  {
    id: 'opening-mode',
    question: '开场打法你偏好哪种？',
    why: '开场模式决定第一镜设计与全片钩子布局，定稿后再换等于重写开头三镜。',
    archImpact: 'high',
    options: ['刺激型：前 3 秒抛爆点，先抓住再解释', '信任型：先讲清"看完你能得到什么"，稳住对的人', '交给编导按主题判断'],
    appliesWhen: '创作者未指定开场策略时（刺激型 vs 信任型是对标拆解发现的核心分野）',
    answeredSignals: ['开场', '开头', '钩子', '前3秒', '前三秒', '首帧', '悬念'],
  },
  {
    id: 'core-promise',
    question: '用一句话说：观众看完这支视频能带走什么？',
    why: '这句承诺是封面、首帧与前 3 秒连续性的地基，没有它三者各说各话，成片后只能返工重做开头。',
    archImpact: 'high',
    answeredSignals: ['核心观点', '一句话', '看完能', '带走', '核心结论', '主旨', '承诺'],
  },
  {
    id: 'duration-platform',
    question: '成片目标时长多少？主要投放到哪个平台？',
    why: '时长直接换算镜头数、平台决定画幅与节奏基准，这两项后改等于整份分镜重排。',
    archImpact: 'high',
    appliesWhen: '未传入 durationBand（时长档位）且 brief 未提及时长或平台时提问',
    answeredSignals: ['时长', '分钟', '抖音', '快手', 'b站', 'bilibili', '视频号', '小红书', 'youtube', 'tiktok', '西瓜视频', '平台'],
  },
  {
    id: 'style-temperament',
    question: '整体气质三选一，你的直觉是哪个？',
    why: '气质先锁定，风格预设、配色与动效能量一次到位，避免素材整批生成完才发现"感觉不对"重做。',
    archImpact: 'high',
    options: ['克制专业：编辑部级排版，信息优先', '温暖手作：手绘质感，亲和治愈', '高能张扬：强对比强节奏，视觉冲击'],
    answeredSignals: ['风格', '气质', '扁平', '手绘', '写实', '像素', '赛博', '复古', '极简', '国潮', '水彩', '插画', 'ins风', '莫兰迪'],
  },
  {
    id: 'reference-video',
    question: '给我一个你喜欢的同类视频链接或频道名——说"想要它那种感觉"就够了。',
    why: '参照物胜过形容词，一条链接顶十轮"再调调感觉"的来回描述返工。',
    archImpact: 'high',
    appliesWhen: '创作者用形容词说不清想要的感觉时优先问这题',
    answeredSignals: ['参考', '对标', '参照', '类似', '像这个', '那种感觉', 'http', 'www.', 'b23.tv', 'bilibili.com', 'douyin.com'],
  },
  {
    id: 'aroll-presence',
    question: '有真人口播素材（A-Roll）吗，还是全程动画/图文？',
    why: '有无口播决定 A/B-Roll 交替骨架，骨架变了每一镜的切法都要重排。',
    archImpact: 'high',
    options: ['有真人口播，A/B 交替', '全程动画/图文，无出镜', '只有配音，无真人画面'],
    answeredSignals: ['口播', '出镜', '真人', '纯动画', '全程动画', '图文', '数字人'],
  },

  // ── medium：改变局部内容取舍，不动整体骨架 ────────────────────────────────
  {
    id: 'must-include',
    question: '有必须出现的内容吗？（数据、案例、金句、产品、鸣谢……）',
    why: '硬性内容先声明，编导能把它织进结构，而不是成稿后硬塞一镜破坏节奏。',
    archImpact: 'medium',
    answeredSignals: ['必须', '一定要', '务必', '要提到', '要包含', '得有', '要出现'],
  },
  {
    id: 'must-avoid',
    question: '有绝对不能出现的内容或说法吗？（敏感点、竞品、已被辟谣的旧说法……）',
    why: '红线越晚发现改动越大，提前一句话就能让全部镜头绕开，省整段删改。',
    archImpact: 'medium',
    answeredSignals: ['不要', '不能出现', '禁止', '避免', '别提', '红线', '敏感', '不得'],
  },
  {
    id: 'core-misconception',
    question: '关于这个主题，观众最常见的误解是什么？',
    why: '误解是现成的钩子弹药，先答它开场反直觉陈述有的放矢，省编导凭空猜观众常识的试错。',
    archImpact: 'medium',
    appliesWhen: '主题存在大众误区时价值最大',
    answeredSignals: ['误解', '误区', '以为', '辟谣', '谣言', '刻板印象'],
  },
  {
    id: 'narration-person',
    question: '旁白用什么人称讲？',
    why: '人称贯穿每句台词，中途换人称等于全部台词重写一遍。',
    archImpact: 'medium',
    options: ['第二人称"你"（对话感）', '第一人称"我"（亲历感）', '第三人称（纪录片感）'],
    answeredSignals: ['人称', '第一人称', '第二人称', '第三人称', '旁白用', '口吻'],
  },
  {
    id: 'jargon-tolerance',
    question: '专业术语能出现多少？',
    why: '术语档位影响每镜措辞与类比用量，晚定就要逐镜改台词。',
    archImpact: 'medium',
    options: ['零术语，全用日常语言', '少量核心术语，出现即解释', '术语自由，观众是内行'],
    answeredSignals: ['术语', '大白话', '通俗', '深入浅出', '专业词', '学术', '行话'],
  },
  {
    id: 'series-belonging',
    question: '这支视频属于某个系列/栏目吗？要沿用系列的固定元素吗？',
    why: '系列自带视觉与角色规范，先声明可直接继承，省掉成片后逐项对齐系列的返工。',
    archImpact: 'medium',
    appliesWhen: '工作台里已有系列/栏目资产时提问最有价值',
    answeredSignals: ['系列', '栏目', '合集', '往期', '上一期', '第一期', '这一期', '连载'],
  },
  {
    id: 'viewing-context',
    question: '观众大概率在什么场景看这支视频？',
    why: '场景决定静音可看度与节奏密度，没按刷手机场景做字幕，前 3 秒就被划走、整版视觉返工。',
    archImpact: 'medium',
    options: ['通勤/碎片时间刷手机（常静音）', '睡前放松', '桌面/课堂专注观看'],
    answeredSignals: ['通勤', '睡前', '碎片时间', '静音', '课堂', '投屏', '刷手机'],
  },
  {
    id: 'visual-density',
    question: '画面信息密度：极简一屏一点，还是饱满可暂停细看？',
    why: '密度决定每镜元素预算，后调密度等于逐镜重排画面布局。',
    archImpact: 'medium',
    options: ['极简：一屏只讲一件事', '适中：主体加一层辅助信息', '饱满：图表注释可暂停研读'],
    answeredSignals: ['极简', '信息量', '密度', '图表', '满屏', '留白'],
  },

  // ── low：只影响收尾与包装细节 ─────────────────────────────────────────────
  {
    id: 'ending-cta',
    question: '结尾要引导观众做什么？',
    why: '只影响最后一镜的一句话，但先定好能让回扣句一次写对，免得成片后补录结尾。',
    archImpact: 'low',
    options: ['引导关注/看下一集', '抛问题引评论', '什么都不引导，戛然而止'],
    answeredSignals: ['关注', '三连', '点赞', '评论', '转发', '引流', '下一期', '带货', '购买', '行动号召'],
  },
  {
    id: 'bgm-mood',
    question: 'BGM 想要什么氛围？（或直接给一首参考曲）',
    why: '音乐可后配，但先知道氛围能让动效节奏一次踩对，省一轮画面与音乐对不上的微调。',
    archImpact: 'low',
    answeredSignals: ['音乐', 'bgm', '配乐', '纯音乐'],
  },
  {
    id: 'brand-elements',
    question: '有固定片头/片尾/水印/口号需要保留位置吗？',
    why: '固定元素占时长占画角，先声明就能预留，后加要逐镜检查遮挡。',
    archImpact: 'low',
    answeredSignals: ['片头', '片尾', '水印', 'logo', '口号', 'slogan', '品牌'],
  },
  {
    id: 'success-metric',
    question: '这支视频发布后，什么结果算"成了"？',
    why: '成功标准定了验收用哪把尺子，先说清就不会按错误指标反复修改成片。',
    archImpact: 'low',
    options: ['完播率/播放量', '涨粉/立住人设', '转化/带货', '把事讲清楚就行'],
    answeredSignals: ['完播', '涨粉', '转化', '播放量', 'kpi', '指标', '数据目标'],
  },
]

function toQuestion(entry: BankEntry): InterviewQuestion {
  return {
    id: entry.id,
    question: entry.question,
    why: entry.why,
    archImpact: entry.archImpact,
    ...(entry.options ? { options: entry.options } : {}),
    ...(entry.appliesWhen ? { appliesWhen: entry.appliesWhen } : {}),
  }
}

/** 完整问题库（未排序未裁剪，已剥离内部匹配信号）——导出供测试与文档消费 */
export const INTERVIEW_QUESTION_BANK: readonly InterviewQuestion[] = QUESTION_BANK.map(toQuestion)

const IMPACT_RANK: Record<InterviewQuestion['archImpact'], number> = { high: 0, medium: 1, low: 2 }

/**
 * 生成一次访谈的问题清单：
 * 1. 裁剪——brief/title 已答的主题跳过（关键词启发式）；传入 durationBand 视为时长题已答；
 * 2. 排序——archImpact high（会改变脚本结构/镜头数/风格选择）排最前，即模式 3 的
 *    "优先问那些答案会改变架构的问题"；同档保持题库顺序（ES2019+ 稳定排序）。
 */
export function buildInterview(input: { title: string; brief: string; durationBand?: string }): InterviewQuestion[] {
  // 匹配范围 = title + brief：标题里也常藏着答案（如「给小学生的相对论」）
  const context = `${input.title}\n${input.brief}`.toLowerCase()
  const hasDurationBand = Boolean(input.durationBand?.trim())
  return QUESTION_BANK.filter((entry) => !(entry.id === DURATION_QUESTION_ID && hasDurationBand))
    .filter((entry) => !entry.answeredSignals.some((signal) => context.includes(signal)))
    .map(toQuestion)
    .sort((a, b) => IMPACT_RANK[a.archImpact] - IMPACT_RANK[b.archImpact])
}
