import { z } from 'zod'
import { ProjectScienceSchema, ShotScienceSchema } from '@/lib/science/schemas'

export const AspectRatioSchema = z.enum(['16:9', '9:16', '1:1', '4:3', '4:5'])
export const RollTypeSchema = z.enum(['a-roll', 'b-roll'])
export const MediaTypeSchema = z.enum(['image', 'video', 'motion', 'manual'])
export const GenerationMethodSchema = z.enum([
  'codex',
  'gpt-image',
  'svg-gen',
  'remotion',
  'hyperframes',
  'manual',
  'custom',
  'tts',
])
export const ProjectStatusSchema = z.enum(['draft', 'scripting', 'producing', 'review', 'done'])
export const ReviewStatusSchema = z.enum(['unreviewed', 'approved', 'rejected'])
export const TaskStatusSchema = z.enum(['pending', 'running', 'completed', 'failed', 'cancelled'])

export const MotionCategorySchema = z.enum([
  'entrance',
  'exit',
  'emphasis',
  'transition',
  'camera',
  'choreography',
  'ambient',
  'data',
  'text',
])

export const MotionEnergySchema = z.enum(['calm', 'medium', 'high'])

export const MotionPresetSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  nameEn: z.string().default(''),
  category: MotionCategorySchema,
  intent: z.string().min(1),
  energy: MotionEnergySchema.default('medium'),
  durationMs: z.object({
    min: z.number().nonnegative(),
    max: z.number().nonnegative(),
    recommended: z.number().nonnegative(),
  }),
  easing: z.string().default(''),
  params: z.string().default(''),
  applicableTo: z.array(z.string()).default([]),
  narrationSync: z.string().default(''),
  forbidden: z.array(z.string()).default([]),
  promptFragment: z.string().default(''),
  gsapHint: z.string().default(''),
  // ── 配方卡知识工程维度（源自 shotcraft 106 卡格式逆向，全部可选、零破坏存量预设）──
  // 设计依据：docs/research/2026-07-20-shotcraft配方卡知识工程分析.md
  /** 调节手感：参数调大调小的感官后果、哪些参数是命门不得降档（对应 shotcraft 参数表"调节手感"列） */
  tuningNotes: z.string().optional(),
  /** 已知坑判例：踩坑记录与裁决结论，须含具体数值（对应 shotcraft "已知坑"章） */
  knownPitfalls: z.array(z.string()).optional(),
  /** 声音搭配：SFX 类型、钉帧时机、防机枪感招法（对应 shotcraft "声音"章） */
  soundHint: z.string().optional(),
  /** 意图层：观众应该感受到什么——说不出观众感受的动效是自嗨（对应 shotcraft "意图"章） */
  audienceFeeling: z.string().optional(),
  /** 落定后建议静止呼吸时长（ms）：关键信息落定必须 hold，排时间线时预留帧预算（shotcraft 铁律） */
  holdRestMs: z.number().nonnegative().optional(),
  builtIn: z.boolean().default(false),
})

export const StyleMotionDefaultsSchema = z.object({
  energy: MotionEnergySchema.default('medium'),
  easePersona: z.string().default(''),
  entranceStyle: z.string().default(''),
  transitionStyle: z.string().default(''),
  notes: z.string().default(''),
})

/** 质感参数化：粗糙度必须是有档位的参数而不是一句形容（Pixar brushstroke controls 范式） */
export const StyleTextureSchema = z.object({
  heroTexture: z.string().default(''),
  secondary: z.array(z.string()).default([]),
  grainLevel: z.number().int().min(0).max(3).default(0),
  grainPromptWord: z.string().default(''),
  edgeQuality: z.string().default(''),
  agingLevel: z.string().default(''),
})

export const StyleLightingSchema = z.object({
  model: z.string().default(''),
  shadow: z.string().default(''),
  gradeName: z.string().default(''),
})

/** 提示词套件：styleSuffix 为逐字锁定区——同义词改写是头号风格漂移源 */
export const StylePromptKitSchema = z.object({
  styleSuffix: z.string().default(''),
  negativePrompt: z.string().default(''),
  paletteLine: z.string().default(''),
  bannedWords: z.array(z.string()).default([]),
})

/**
 * SVG 风格套件（风格沉淀层）：面向「LLM 写 SVG 代码」的可复用风格提示词包。
 * 与 promptKit（扩散模型位图向）互补——SVG 生成是代码生成，维度是图形语言/线条/渐变策略而非光影质感。
 * 一次提取、系列复用；具体素材（每镜头的主体与装饰）不沉淀，由镜头 visualPrompt 组装。
 */
export const SvgStyleKitSchema = z.object({
  /** 60-120 词英文短语序列（逐字锁定）：图形语言→造型几何→边角处理→色彩策略→质感→构图倾向 */
  svgStylePrompt: z.string().default(''),
  /** 色板行：role hex 对照，生成时逐字带上（如 background #0B1E2D, primary #E8F1F2, accent #FF6B35） */
  paletteLine: z.string().default(''),
  /** 线条规格英文短语：描边宽度档位/端点/是否无描边（如 no strokes, filled shapes only 或 2.5px rounded strokes） */
  strokeSpec: z.string().default(''),
  /** 渐变与质感策略：flat solid fills only / subtle vertical linear gradients / feTurbulence grain 等 */
  gradientPolicy: z.string().default(''),
  /** 风格母题装饰词汇（英文）：该风格生成装饰元素时的取材池（如 scattered stars, concentric arcs） */
  motifs: z.array(z.string()).default([]),
  /** SVG 生成禁项（英文）：最容易破坏该风格的画法（如 drop shadows, 3d bevel, photorealistic detail） */
  bannedInSvg: z.array(z.string()).default([]),
})

/** 渲染端后处理：把模型最难稳定复现的质感维度移到确定性管线里（CSS/Remotion 兜底） */
export const StyleRenderingSchema = z.object({
  cssVars: z.record(z.string(), z.string()).default({}),
  grainOverlayOpacity: z.number().min(0).max(1).default(0),
  halftone: z.boolean().default(false),
  vignette: z.number().min(0).max(1).default(0),
})

/** V3 第一眼定位：3 秒内整体感（人读一句话 + 四轴档位 + 词典 A/C 组编译词组），无明确立场的轴留空 */
export const StyleFirstImpressionSchema = z.object({
  oneLiner: z.string().default(''),
  priceFeel: z.enum(['premium', 'neutral', 'playful-cheap', '']).default(''),
  noiseFeel: z.enum(['quiet', 'balanced', 'busy', '']).default(''),
  timeFeel: z.enum(['nostalgic', 'timeless', 'futuristic', 'retrofuture', 'contemporary', '']).default(''),
  edgeFeel: z.enum(['sharp', 'balanced', 'gentle', '']).default(''),
  promptWords: z.string().default(''),
})

/** V3 温度定位：暖冷 × 格调双轴——色温只解决暖冷，格调靠光质与面质；kelvinHint 仅光线可信的具象风格填写 */
export const StyleTemperatureSchema = z.object({
  axis: z.enum(['warm', 'neutral', 'cool', 'mixed']).default('neutral'),
  register: z.string().default(''),
  kelvinHint: z.string().default(''),
  promptWords: z.string().default(''),
})

/** V3 表面触感：texture.grainLevel 管颗粒量，surface 管反射率与触觉隐喻（贵感/塑料感的主战场） */
export const StyleSurfaceSchema = z.object({
  finish: z.enum(['matte', 'eggshell', 'satin', 'gloss', 'mixed']).default('matte'),
  tactileWord: z.string().default(''),
  imperfection: z.string().default(''),
  promptWords: z.string().default(''),
})

/** V3 参照锚点：有名有姓的稳定语义锚；contentLeak 记录内容渗漏风险（Cow of Rembrandt 效应）；一个风格只允许 1 个 primary；livingArtist 仅限内部研究理解（legality 应为 caution/avoid，prompt 里改述为工艺词） */
export const StyleReferenceAnchorSchema = z.object({
  term: z.string().min(1),
  type: z.enum(['medium', 'process', 'movement', 'era', 'filmStock', 'camera', 'deceasedArtist', 'livingArtist', 'genre', 'place']),
  strength: z.enum(['primary', 'secondary']).default('secondary'),
  legality: z.enum(['safe', 'caution', 'avoid']).default('safe'),
  contentLeak: z.string().default(''),
})

/** V3 光线脚本：八维光谱（主光源/方向/软硬/辅光阴影/轮廓/氛围/比值）；promptLine 为逐字锁定的编译产物 */
export const StyleLightingScriptSchema = z.object({
  keySource: z.string().default(''),
  direction: z.string().default(''),
  quality: z.enum(['soft', 'hard', 'mixed', 'flat', '']).default(''),
  fillAndShadow: z.string().default(''),
  rim: z.string().default(''),
  atmosphere: z.string().default(''),
  contrastRatio: z.string().default(''),
  promptLine: z.string().default(''),
})

/** V3 感觉词典条目：本风格专属的感觉→英文词组映射（上游 LLM 写 visualPrompt 时查表，防自由发挥漂移） */
export const StyleFeelEntrySchema = z.object({
  feel: z.string().min(1),
  channel: z.enum(['color', 'light', 'surface', 'composition', 'combo']).default('combo'),
  promptPhrase: z.string().min(1),
  avoidWords: z.array(z.string()).default([]),
})

/** V3 负面纪律条目：每条禁令配正向替代（自回归模型上正向替代才是被执行的那半）；hard 进每个 prompt，soft 仅冲突时启用 */
export const StyleNegativeDisciplineEntrySchema = z.object({
  avoid: z.string().min(1),
  insteadSay: z.string().default(''),
  severity: z.enum(['hard', 'soft']).default('hard'),
})

export const StylePresetSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  nameEn: z.string().default(''),
  category: z.string().default('通用'),
  description: z.string().default(''),
  suitableFor: z.string().default(''),
  palette: z.object({
    bg: z.string().min(1),
    primary: z.string().min(1),
    secondary: z.string().min(1),
    accent: z.array(z.string().min(1)).min(1).max(2),
  }),
  fonts: z.object({ display: z.string().default(''), body: z.string().default('') }).default({ display: '', body: '' }),
  mood: z.array(z.string()).default([]),
  forbidden: z.array(z.string()).default([]),
  motionDefaults: StyleMotionDefaultsSchema.default({
    energy: 'medium',
    easePersona: '',
    entranceStyle: '',
    transitionStyle: '',
    notes: '',
  }),
  mediumClaim: z.string().default(''),
  texture: StyleTextureSchema.optional(),
  lighting: StyleLightingSchema.optional(),
  eraArtifacts: z.array(z.string()).default([]),
  promptKit: StylePromptKitSchema.optional(),
  svgKit: SvgStyleKitSchema.optional(),
  rendering: StyleRenderingSchema.optional(),
  // ---- V3 字段（全部可选，向后兼容；详见 docs/research/2026-07-20-风格描述科学与模板V3调研.md）----
  firstImpression: StyleFirstImpressionSchema.optional(),
  temperature: StyleTemperatureSchema.optional(),
  surface: StyleSurfaceSchema.optional(),
  referenceAnchors: z.array(StyleReferenceAnchorSchema).default([]),
  lightingScript: StyleLightingScriptSchema.optional(),
  feelLexicon: z.array(StyleFeelEntrySchema).default([]),
  negativeDiscipline: z.array(StyleNegativeDisciplineEntrySchema).default([]),
  /** V3 一致性操作规程：不变项重申/参考图策略/同批策略的一段话规程 */
  consistencyRecipe: z.string().default(''),
  design: z.string().min(1),
  builtIn: z.boolean().default(false),
})

export const ProjectStyleMetaSchema = z.object({
  version: z.literal('1.0'),
  styleId: z.string().default(''),
  name: z.string().default(''),
  palette: z.object({
    bg: z.string().min(1),
    primary: z.string().min(1),
    secondary: z.string().min(1),
    accent: z.array(z.string().min(1)).min(1).max(2),
  }),
  fonts: z.object({ display: z.string().default(''), body: z.string().default('') }).default({ display: '', body: '' }),
  mood: z.array(z.string()).default([]),
  motionDefaults: StyleMotionDefaultsSchema.default({
    energy: 'medium',
    easePersona: '',
    entranceStyle: '',
    transitionStyle: '',
    notes: '',
  }),
  mediumClaim: z.string().default(''),
  promptKit: StylePromptKitSchema.optional(),
  svgKit: SvgStyleKitSchema.optional(),
  rendering: StyleRenderingSchema.optional(),
  // ---- V3 拼装原料（全部 optional，输出类型不新增必填项；随 style.json 快照直通提示词组装器，缺失时拼装行为与 V2 逐字节一致）----
  surface: StyleSurfaceSchema.optional(),
  referenceAnchors: z.array(StyleReferenceAnchorSchema).optional(),
  lightingScript: StyleLightingScriptSchema.optional(),
  negativeDiscipline: z.array(StyleNegativeDisciplineEntrySchema).optional(),
})

/** 运动矢量：角度 0=向右 90=向上 180=向左 270=向下（屏幕坐标语义） */
export const MotionVectorSchema = z.object({
  angle: z.number().min(0).max(360).optional(),
  speed: z.enum(['static', 'slow', 'medium', 'fast']).default('medium'),
  anchor: z.string().default(''),
})

/** 接缝叙事意图：决定允许的技法族（见 MOTION 总纲意图→技法映射表） */
export const SeamIntentSchema = z.enum([
  'sequence',
  'parallel',
  'contrast',
  'zoom-in-detail',
  'zoom-out-context',
  'time-passage',
  'time-compress',
  'cause-effect',
  'analogy',
  'chapter',
  'reveal',
  'impact',
])

/** 跨镜存活元素：科普动画的王牌——前镜的主角变成下一镜的道具/背景 */
export const SeamCarryOverSchema = z.object({
  element: z.string().min(1),
  fromRole: z.enum(['hero', 'prop', 'background']).default('hero'),
  toRole: z.enum(['hero', 'prop', 'background']).default('prop'),
  transform: z.enum(['position', 'scale-up', 'scale-down', 'morph']).default('position'),
})

/** 声音桥：J=下一段声音先行制造期待；L=上一段声音滞后留余韵 */
export const AudioBridgeSchema = z.object({
  type: z.enum(['J', 'L', 'none']).default('none'),
  offsetMs: z.number().min(0).max(2000).default(0),
})

/** 接缝规格：一条缝的完整契约（归属前镜，描述它与下一镜的关系） */
export const SeamSpecSchema = z.object({
  presetId: z.string().default(''),
  intent: SeamIntentSchema.optional(),
  overlapFrames: z.number().int().min(0).max(90).optional(),
  carryOver: z.array(SeamCarryOverSchema).default([]),
  audioBridge: AudioBridgeSchema.optional(),
  zoomTarget: z.string().default(''),
  maskShape: z.enum(['circle', 'inset', 'diagonal', 'custom', '']).default(''),
  sfx: z.string().default(''),
  note: z.string().default(''),
})

export const ShotMotionSchema = z.object({
  entrance: z.string().default(''),
  emphasis: z.string().default(''),
  exit: z.string().default(''),
  transitionOut: z.string().default(''),
  camera: z.string().default(''),
  syncNotes: z.string().default(''),
  entranceVector: MotionVectorSchema.optional(),
  exitVector: MotionVectorSchema.optional(),
  seam: SeamSpecSchema.optional(),
})

export const EMPTY_SHOT_MOTION = {
  entrance: '',
  emphasis: '',
  exit: '',
  transitionOut: '',
  camera: '',
  syncNotes: '',
}

/** 镜头元素编排：显式声明主体/辅助/氛围与归宿（name 与 beats.target 的语义名对齐） */
export const ShotElementSchema = z.object({
  name: z.string().min(1),
  role: z.enum(['protagonist', 'support', 'ambient']),
  description: z.string().default(''),
  fate: z.enum(['exit', 'swap', 'persist', '']).default(''),
})

/** 音效提示：一条镜头内的声音事件（L0 只做数据与提示单，不做混音） */
export const SfxCueSchema = z.object({
  event: z.string().default(''),
  type: z
    .enum(['whoosh', 'pop', 'tick', 'impact', 'riser', 'ding', 'rumble', 'shimmer', 'custom'])
    .default('custom'),
  atMs: z.number().min(0).optional(),
  gainDb: z.number().min(-40).max(0).optional(),
  note: z.string().default(''),
})

export const ShotSoundSchema = z.object({
  sfx: z.array(SfxCueSchema).default([]),
  bgmNote: z.string().default(''),
})

/** 旁白词级时间戳：来自 TTS 后转写对齐或估算 */
export const NarrationWordSchema = z.object({
  text: z.string().min(1),
  startMs: z.number().min(0),
  endMs: z.number().min(0),
})

/** 镜头配音：audio-first 主时间轴。镜头时长 = durationMs + tailMs */
export const ShotNarrationSchema = z.object({
  assetId: z.string().default(''),
  source: z.enum(['tts', 'upload', 'none']).default('none'),
  voice: z.string().default(''),
  model: z.string().default(''),
  durationMs: z.number().min(0).default(0),
  tailMs: z.number().min(0).max(5000).default(400),
  words: z.array(NarrationWordSchema).default([]),
  alignedBy: z.enum(['api', 'estimate', 'manual', '']).default(''),
  textSnapshot: z.string().default(''),
})

/** 节拍事件：镜头内元素动画的词级调度（atMs 相对镜头/音频起点） */
export const BeatEventSchema = z.object({
  atMs: z.number().min(0),
  action: z.enum(['enter', 'emphasize', 'exit', 'camera', 'swap', 'count', 'draw']),
  target: z.string().min(1),
  presetId: z.string().default(''),
  anchor: z.string().default(''),
  note: z.string().default(''),
})

export const AssetVersionSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(['image', 'video', 'motion', 'audio']),
  relativePath: z.string().min(1),
  mimeType: z.string().min(1),
  fileName: z.string().min(1),
  fileSize: z.number().nonnegative(),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  durationSec: z.number().positive().optional(),
  prompt: z.string().default(''),
  generator: z.string().default('manual'),
  model: z.string().optional(),
  seed: z.number().int().optional(),
  source: z.string().default('local'),
  reviewStatus: ReviewStatusSchema.default('unreviewed'),
  reviewNote: z.string().default(''),
  createdAt: z.string().datetime(),
})

/** 项目级 BGM（L1）：relativePath 相对项目目录；gainDb 为铺底基准增益，duckDb 为旁白区间压低量（负值） */
export const ProjectBgmSchema = z.object({
  relativePath: z.string().min(1),
  fileName: z.string().default(''),
  gainDb: z.number().min(-40).max(6).default(0),
  duckDb: z.number().min(-40).max(0).default(-12),
})

/** 镜头能量档：与渲染端 RenderEnergy 同刻度（remotion/props.ts），显式标注时优先于 lib/energy-curve 的角色+运动推断 */
export const ShotEnergySchema = z.enum(['calm', 'low', 'medium', 'high'])

export const ShotSchema = z.object({
  id: z.string().min(1),
  sequence: z.number().int().positive(),
  rollType: RollTypeSchema,
  mediaType: MediaTypeSchema,
  durationSec: z.number().min(0.5).max(600),
  scriptText: z.string(),
  visualPrompt: z.string(),
  generationMethod: GenerationMethodSchema,
  notes: z.string(),
  motion: ShotMotionSchema.default(EMPTY_SHOT_MOTION),
  sound: ShotSoundSchema.optional(),
  narration: ShotNarrationSchema.optional(),
  beats: z.array(BeatEventSchema).optional(),
  elements: z.array(ShotElementSchema).optional(),
  assetVersions: z.array(AssetVersionSchema).default([]),
  activeAssetId: z.string().optional(),
  taskStatus: z.enum(['idle', 'pending', 'running', 'completed', 'failed']).default('idle'),
  reviewStatus: ReviewStatusSchema.default('unreviewed'),
  science: ShotScienceSchema.optional(),
  /** 导演显式标注的能量档（可选）：喂渲染端タメツメ/止め絵链路与能量曲线体检，缺省走推断 */
  energy: ShotEnergySchema.optional(),
  /** 背景板引用（两层素材模型）：指向 Project.backgrounds 条目；渲染时背景层垫底、镜头素材作前景叠加 */
  backgroundId: z.string().optional(),
})

/**
 * 项目级背景板（风格沉淀层的画面化）：一个风格/系列的背景生成一次全片复用，
 * 镜头素材退化为前景层（透明底 SVG / 局部元素）。来源：从既有镜头素材「提升」（复制文件到
 * backgrounds/ 目录）或剪贴板粘贴，不引入独立生成链路。
 */
export const ProjectBackgroundSchema = z.object({
  id: z.string().min(1),
  name: z.string().default(''),
  /** 项目目录内相对路径，形如 backgrounds/<id>.svg */
  relativePath: z.string().min(1),
  mimeType: z.string().min(1),
  fileSize: z.number().nonnegative().default(0),
  /** 来源描述：提升自哪条素材 / 剪贴板 */
  source: z.string().default(''),
  prompt: z.string().default(''),
  createdAt: z.string().datetime(),
})

/** 全片色彩脚本（事前意图层）：选定 lib/color-script.ts 的弧线模板后，渲染层按镜头位置编译 CSS filter */
export const ProjectColorScriptSchema = z.object({ templateId: z.string().min(1) })

export const ProjectSchema = z.object({
  version: z.literal('1.0'),
  id: z.string().min(1),
  title: z.string().min(1).max(120),
  brief: z.string(),
  aspectRatio: AspectRatioSchema,
  status: ProjectStatusSchema,
  coverAssetId: z.string().optional(),
  shots: z.array(ShotSchema),
  bgm: ProjectBgmSchema.optional(),
  /** 项目级背景板列表（两层素材模型的沉淀层），文件落在项目 backgrounds/ 目录；可选保持旧数据/字面量兼容 */
  backgrounds: z.array(ProjectBackgroundSchema).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  science: ProjectScienceSchema.optional(),
  // PATCH 语义:updateProject 浅合并 + JSON 序列化丢 undefined 键,客户端「停用」显式传 null,
  // 此处把 null 预处理为 undefined,使 {...current, ...patch} 覆盖后经 ProjectSchema.parse 剥键落盘
  colorScript: z.preprocess((value) => (value === null ? undefined : value), ProjectColorScriptSchema.optional()),
})

export const CreateProjectInputSchema = z.object({
  title: z.string().trim().min(1).max(120),
  brief: z.string().trim().default(''),
  aspectRatio: AspectRatioSchema.default('16:9'),
  shotCount: z.number().int().min(1).max(100).default(6),
  visualDirection: z.string().trim().default(''),
  styleId: z.string().trim().optional(),
  generateScript: z.boolean().default(true),
})

/** 任务快照中的角色外观锁定成员(来自角色库,随任务 input 直通提示词组装器) */
export const TaskCastMemberSchema = z.object({
  name: z.string(),
  role: z.string().default(''),
  appearance: z.string().default(''),
  wardrobe: z.string().default(''),
  traits: z.array(z.string()).default([]),
})

export const TaskInputSchema = z.object({
  aspectRatio: AspectRatioSchema,
  durationSec: z.number().positive(),
  rollType: RollTypeSchema,
  mediaType: MediaTypeSchema,
  scriptText: z.string(),
  visualPrompt: z.string(),
  notes: z.string(),
  design: z.string(),
  motion: z.string().default(''),
  shotMotion: ShotMotionSchema.optional(),
  style: ProjectStyleMetaSchema.optional(),
  narration: ShotNarrationSchema.optional(),
  beats: z.array(BeatEventSchema).optional(),
  rejectionReason: z.string().optional(),
  referenceAssets: z.array(z.string()).default([]),
  cast: z.array(TaskCastMemberSchema).default([]),
})

export const GenerationTaskSchema = z.object({
  version: z.literal('1.0'),
  id: z.string().min(1),
  projectId: z.string().min(1),
  shotId: z.string().min(1).optional(),
  kind: z.enum(['asset', 'script', 'final-render']),
  executor: z.enum(['codex', 'gpt-image', 'svg-gen', 'remotion', 'hyperframes', 'tts', 'custom', 'assemble', 'video-gen']),
  status: TaskStatusSchema,
  input: TaskInputSchema.or(z.record(z.string(), z.unknown())),
  progress: z.number().min(0).max(100).default(0),
  attempt: z.number().int().nonnegative().default(0),
  maxAttempts: z.number().int().min(1).default(3),
  error: z.string().optional(),
  createdAt: z.string().datetime(),
  startedAt: z.string().datetime().optional(),
  finishedAt: z.string().datetime().optional(),
  output: z
    .object({
      relativePath: z.string(),
      mimeType: z.string(),
      fileName: z.string(),
      fileSize: z.number().nonnegative(),
      model: z.string().optional(),
      source: z.string(),
    })
    .optional(),
})

export const ProviderSettingsSchema = z.object({
  baseUrl: z.string().url().or(z.literal('')),
  model: z.string(),
  apiKeyConfigured: z.boolean().default(false),
})

/** 语音服务：TTS 生成与转写对齐（OpenAI 兼容 /audio/speech 与 /audio/transcriptions） */
export const SpeechSettingsSchema = ProviderSettingsSchema.extend({
  voice: z.string().default('alloy'),
  transcribeModel: z.string().default('whisper-1'),
})

export const PublicSettingsSchema = z.object({
  text: ProviderSettingsSchema,
  image: ProviderSettingsSchema,
  video: ProviderSettingsSchema,
  speech: SpeechSettingsSchema.default({
    baseUrl: '',
    model: '',
    apiKeyConfigured: false,
    voice: 'alloy',
    transcribeModel: 'whisper-1',
  }),
  defaults: z.object({
    aspectRatio: AspectRatioSchema,
    shotCount: z.number().int().min(1).max(100),
    maxAttempts: z.number().int().min(1).max(10),
    concurrency: z.number().int().min(1).max(8),
  }),
  customCommand: z.string().default(''),
})

export type AspectRatio = z.infer<typeof AspectRatioSchema>
export type AssetVersion = z.infer<typeof AssetVersionSchema>
export type ShotEnergy = z.infer<typeof ShotEnergySchema>
export type Shot = z.infer<typeof ShotSchema>
export type Project = z.infer<typeof ProjectSchema>
export type CreateProjectInput = z.infer<typeof CreateProjectInputSchema>
export type GenerationTask = z.infer<typeof GenerationTaskSchema>
export type PublicSettings = z.infer<typeof PublicSettingsSchema>
export type MotionCategory = z.infer<typeof MotionCategorySchema>
export type MotionEnergy = z.infer<typeof MotionEnergySchema>
export type MotionPreset = z.infer<typeof MotionPresetSchema>
export type StylePreset = z.infer<typeof StylePresetSchema>
export type StyleMotionDefaults = z.infer<typeof StyleMotionDefaultsSchema>
export type ShotMotion = z.infer<typeof ShotMotionSchema>
export type ProjectStyleMeta = z.infer<typeof ProjectStyleMetaSchema>
export type MotionVector = z.infer<typeof MotionVectorSchema>
export type SeamIntent = z.infer<typeof SeamIntentSchema>
export type SeamCarryOver = z.infer<typeof SeamCarryOverSchema>
export type AudioBridge = z.infer<typeof AudioBridgeSchema>
export type SeamSpec = z.infer<typeof SeamSpecSchema>
export type SfxCue = z.infer<typeof SfxCueSchema>
export type ShotSound = z.infer<typeof ShotSoundSchema>
export type ProjectBgm = z.infer<typeof ProjectBgmSchema>
export type ProjectColorScript = z.infer<typeof ProjectColorScriptSchema>
export type NarrationWord = z.infer<typeof NarrationWordSchema>
export type ShotNarration = z.infer<typeof ShotNarrationSchema>
export type BeatEvent = z.infer<typeof BeatEventSchema>
export type ShotElement = z.infer<typeof ShotElementSchema>
export type SpeechSettings = z.infer<typeof SpeechSettingsSchema>
export type StyleTexture = z.infer<typeof StyleTextureSchema>
export type StyleLighting = z.infer<typeof StyleLightingSchema>
export type StylePromptKit = z.infer<typeof StylePromptKitSchema>
export type SvgStyleKit = z.infer<typeof SvgStyleKitSchema>
export type ProjectBackground = z.infer<typeof ProjectBackgroundSchema>
export type StyleRendering = z.infer<typeof StyleRenderingSchema>
export type StyleFirstImpression = z.infer<typeof StyleFirstImpressionSchema>
export type StyleTemperature = z.infer<typeof StyleTemperatureSchema>
export type StyleSurface = z.infer<typeof StyleSurfaceSchema>
export type StyleReferenceAnchor = z.infer<typeof StyleReferenceAnchorSchema>
export type StyleLightingScript = z.infer<typeof StyleLightingScriptSchema>
export type StyleFeelEntry = z.infer<typeof StyleFeelEntrySchema>
export type StyleNegativeDisciplineEntry = z.infer<typeof StyleNegativeDisciplineEntrySchema>
export type TaskCastMember = z.infer<typeof TaskCastMemberSchema>

export const DEFAULT_DESIGN = `# DESIGN.md

## 视觉方向

- 整体气质：克制、真实、有制作感
- 色彩：中性色为主，用一个高辨识度强调色
- 构图：主体清晰，保留字幕安全区
- 光线：自然、干净，避免过度锐化
- 镜头语言：信息优先，运动有明确目的

## 禁止项

- 不使用无意义装饰
- 不生成乱码文字和错误品牌标识
- 不改变项目画面比例
`
