/**
 * 事件驱动音效映射表（L0：只出提示单，不做混音）。
 * 来源：docs/research/2026-07-20-声音设计管线调研.md §3。
 * 与像素驱动 V2A 相反，本表利用结构化动画事件（预设 id + 时序）做确定性映射——
 * Wwise event→sound 范式：零识别误差、零推理成本、离线可用。
 */
import type { Project, SfxCue, Shot } from '@/lib/contracts'
import { DATA_PERCEPTION_SFX_RULES } from '@/lib/library/motion/data-perception'
import { GAZE_SFX_RULES } from '@/lib/library/motion/gaze-guidance'
import { PHYSICAL_SFX_RULES } from '@/lib/library/motion/physical-weight'
import { RHYTHM_SFX_RULES } from '@/lib/library/motion/rhythm-musical'
import { TRANSITION_SFX_RULES } from '@/lib/library/motion/transition-grammar'

export type SfxRule = {
  /** 预设 id 前缀匹配（最长前缀优先） */
  prefix: string
  sfxType: SfxCue['type']
  /** 视觉锚点事件描述（决定 atMs 语义） */
  anchor: string
  /** 素材时长建议 */
  durationHint: string
  /** transient 峰值相对视觉事件的偏移建议（正=滞后；音频提前会被察觉，禁止 >1 帧） */
  peakOffsetHint: string
  /** 能量档 1=轻 2=中 3=重 */
  energy: 0 | 1 | 2 | 3
  /** 相对旁白的增益建议 */
  gainDb: number
  /** 搜索关键词（Freesound/素材库） */
  searchKeywords: string
  note: string
}

/** 顺序即优先级：更具体的前缀放前面 */
export const SFX_RULES: SfxRule[] = [
  {
    prefix: 'ent-pop',
    sfxType: 'pop',
    anchor: '缩放 overshoot 峰值帧',
    durationHint: '80-150ms',
    peakOffsetHint: '0~+20ms',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'pop plop bubble ui',
    note: '多元素 stagger 时只配首个或整组配一个',
  },
  {
    prefix: 'ent-slide',
    sfxType: 'whoosh',
    anchor: '入场落定帧',
    durationHint: '200-400ms',
    peakOffsetHint: 'peak 对齐落定帧；文件头提前约 150ms',
    energy: 1,
    gainDb: -14,
    searchKeywords: 'soft whoosh swish short',
    note: 'whoosh 方向感与运动方向一致',
  },
  {
    prefix: 'ent-fly',
    sfxType: 'whoosh',
    anchor: '入场落定帧',
    durationHint: '200-400ms',
    peakOffsetHint: 'peak 对齐落定帧；文件头提前约 150ms',
    energy: 1,
    gainDb: -14,
    searchKeywords: 'soft whoosh flyby',
    note: '',
  },
  {
    prefix: 'ent-fade',
    sfxType: 'shimmer',
    anchor: '开始帧',
    durationHint: '300-800ms',
    peakOffsetHint: '0ms 起播',
    energy: 0,
    gainDb: -18,
    searchKeywords: 'airy shimmer soft',
    note: '默认静默，仅需要氛围时配',
  },
  {
    prefix: 'ent-draw',
    sfxType: 'custom',
    anchor: '描画全程',
    durationHint: '跟随描画时长',
    peakOffsetHint: '0ms 起播',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'pencil scribble draw sketch',
    note: '',
  },
  {
    prefix: 'ent-mask',
    sfxType: 'whoosh',
    anchor: '遮罩扫过全程',
    durationHint: '300-600ms（≈揭示时长）',
    peakOffsetHint: 'peak 对齐揭示完成帧；文件头提前约 200ms',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft whoosh sweep fabric',
    note: '扫过声方向感与遮罩展开方向一致',
  },
  {
    prefix: 'ent-rise',
    sfxType: 'whoosh',
    anchor: '入场落定帧',
    durationHint: '200-400ms',
    peakOffsetHint: 'peak 对齐落定帧；文件头提前约 150ms',
    energy: 1,
    gainDb: -14,
    searchKeywords: 'soft whoosh rise up',
    note: '音高上行贴合升起语义',
  },
  {
    prefix: 'ent-blur',
    sfxType: 'shimmer',
    anchor: '开始帧',
    durationHint: '300-700ms（≈对焦时长）',
    peakOffsetHint: '0ms 起播',
    energy: 0,
    gainDb: -20,
    searchKeywords: 'airy shimmer focus soft',
    note: '默认静默，回忆/显微语义需要氛围时才配',
  },
  {
    prefix: 'ent-text',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '逐词级联不配逐词音效（琐碎），整句登场需要时配一条软 whoosh',
  },
  {
    prefix: 'emp-count',
    sfxType: 'tick',
    anchor: '滚动起点→终点（与读数同长）',
    durationHint: 'tick 循环=滚动时长；结尾 ding 150ms',
    peakOffsetHint: 'tick 与数字词组同起止；ding 0~+30ms 于定格帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'tick counter ratchet ding',
    note: '滚动时长取自旁白数字词组时长；结尾 ding 提到 -12dB',
  },
  {
    prefix: 'emp-shake',
    sfxType: 'rumble',
    anchor: '震动开始帧',
    durationHint: '150-300ms',
    peakOffsetHint: '0~+30ms',
    energy: 2,
    gainDb: -10,
    searchKeywords: 'short rumble thud bass',
    note: '低频为主，避开旁白中频',
  },
  {
    prefix: 'emp-',
    sfxType: 'tick',
    anchor: '脉冲/高亮峰值帧',
    durationHint: '30-120ms',
    peakOffsetHint: '0~+20ms',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'tick ping ui highlight',
    note: '每镜头最多 2 次，防琐碎',
  },
  {
    prefix: 'dat-number',
    sfxType: 'tick',
    anchor: '滚动起点→终点（与读数同长）',
    durationHint: 'tick 循环=滚动时长；结尾 ding 150ms',
    peakOffsetHint: 'tick 与数字词组同起止；ding 0~+30ms 于定格帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'tick counter ratchet ding',
    note: '多指标错峰滚动时只给主指标配 ding',
  },
  {
    prefix: 'dat-bar',
    sfxType: 'riser',
    anchor: '主角柱生长全程',
    durationHint: '400-800ms（≈生长时长）',
    peakOffsetHint: '随生长起止；落定帧可补一声 -18dB tick',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft riser grow swell',
    note: '只给主角柱配，群柱错峰生长不逐条配声',
  },
  {
    prefix: 'dat-line',
    sfxType: 'custom',
    anchor: '描画全程',
    durationHint: '跟随描画时长',
    peakOffsetHint: '0ms 起播；末端数据点 pop 处补一声 tick',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'pencil draw line sweep data',
    note: '收笔帧是重音帧，tick 对齐收笔',
  },
  {
    prefix: 'dat-pie',
    sfxType: 'riser',
    anchor: '扇形扫开全程',
    durationHint: '500-1000ms（≈扫开时长）',
    peakOffsetHint: '随扫开起止；落定帧补 tick',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft riser sweep swell',
    note: '标签 pop 与落定 tick 同帧',
  },
  {
    prefix: 'dat-map',
    sfxType: 'pop',
    anchor: '每个点亮起帧',
    durationHint: '60-120ms/点',
    peakOffsetHint: '0~+20ms 于各点亮起帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft pop blip sonar ping',
    note: '点多时只配前 3 个与主角点，主角点音高最高',
  },
  {
    prefix: 'dat-',
    sfxType: 'tick',
    anchor: '数据落定帧',
    durationHint: '30-120ms',
    peakOffsetHint: '0~+20ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'tick data ui ping',
    note: '数据动画克制配声：一镜一声，落定即重音',
  },
  {
    prefix: 'txt-keyword',
    sfxType: 'pop',
    anchor: '关键词 pop 峰值帧',
    durationHint: '60-120ms',
    peakOffsetHint: '0~+20ms 于重读音节',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft pop tick accent ui',
    note: '与旁白重读音节同帧，一句最多 1 次',
  },
  {
    prefix: 'txt-strike',
    sfxType: 'custom',
    anchor: '删除线起笔帧',
    durationHint: '200-350ms（划除）+ 100ms（新词 pop）',
    peakOffsetHint: '划除声随描线起止；pop 0~+20ms 于新词落位',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'pencil strike scribble cross out pop',
    note: '划除与更正是两声：先擦写后轻 pop',
  },
  {
    prefix: 'txt-',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '常规文字动效默认静默（逐词配声琐碎）；标题仪式级登场需要氛围时配软 whoosh',
  },
  {
    prefix: 'ext-',
    sfxType: 'whoosh',
    anchor: '退场开始帧',
    durationHint: '200-350ms',
    peakOffsetHint: '起播对齐退场开始',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'whoosh out reverse descend',
    note: '默认不配，仅"清场让位给新主体"时配（音高下行）',
  },
  {
    prefix: 'trn-flash-cut',
    sfxType: 'impact',
    anchor: '白帧峰值',
    durationHint: '300-600ms',
    peakOffsetHint: '0~+30ms 于闪峰帧',
    energy: 3,
    gainDb: -6,
    searchKeywords: 'camera shutter flash impact',
    note: '闪切必配音效；全片 ≤3 次',
  },
  {
    prefix: 'trn-defocus-dissolve',
    sfxType: 'shimmer',
    anchor: '叠化中点',
    durationHint: '500-800ms',
    peakOffsetHint: '居中',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'air swell soft pad',
    note: '可不配',
  },
  {
    prefix: 'trn-whip-pan',
    sfxType: 'whoosh',
    anchor: '甩动最快点',
    durationHint: '250-500ms',
    peakOffsetHint: 'peak 对齐最快点；起播提前 10-20ms',
    energy: 2,
    gainDb: -10,
    searchKeywords: 'sharp whoosh whip fast',
    note: '包络匹配镜头速度曲线',
  },
  {
    prefix: 'trn-',
    sfxType: 'whoosh',
    anchor: '新画面落定帧',
    durationHint: '300-600ms（≈转场时长）',
    peakOffsetHint: 'peak 对齐落定帧；文件头提前 100-200ms',
    energy: 2,
    gainDb: -10,
    searchKeywords: 'whoosh transition swish',
    note: '章节级大转场改用 riser(800-1500ms)+impact 组合，全片限 1-3 次',
  },
  {
    prefix: 'cam-whip',
    sfxType: 'whoosh',
    anchor: '平移速度最快点',
    durationHint: '250-500ms',
    peakOffsetHint: 'peak 对齐最快点；起播提前 10-20ms',
    energy: 2,
    gainDb: -10,
    searchKeywords: 'airy whoosh pan fast',
    note: '',
  },
  {
    prefix: 'cam-push',
    sfxType: 'riser',
    anchor: '推镜全程',
    durationHint: '500-1200ms',
    peakOffsetHint: '随镜头起止',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'low swell sub riser',
    note: '只在"揭示重要结论"的推镜使用，其余不配',
  },
  {
    prefix: 'cam-zoom',
    sfxType: 'riser',
    anchor: '变焦全程',
    durationHint: '500-1200ms',
    peakOffsetHint: '随镜头起止',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'low swell zoom',
    note: '同 cam-push',
  },
  {
    prefix: 'cam-',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '环绕/漂移等持续性运动不配一次性音效（会显得廉价）',
  },
  {
    prefix: 'cho-',
    sfxType: 'whoosh',
    anchor: '整组级联的首个元素起动帧',
    durationHint: '250-450ms（覆盖级联总窗）',
    peakOffsetHint: 'peak 对齐首元素落定；文件头提前约 120ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh group cascade',
    note: '整组只配一声，绝不逐条配（琐碎）',
  },
  {
    prefix: 'amb-',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '呼吸/漂浮/光晕是保活层，由 BGM 底床承担氛围，不配一次性音效',
  },
  // ── 日式运动语法预设映射（匹配按最长前缀，追加于表尾不影响既有规则优先级）──
  {
    prefix: 'emp-tame',
    sfxType: 'riser',
    anchor: '蓄力起点→爆发帧',
    durationHint: '400-900ms（≈蓄力时长）+ 爆发 impact 100ms',
    peakOffsetHint: 'riser 随蓄力起止；爆发帧 0~+30ms 压一声 impact',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'riser tension build up snap impact',
    note: 'タメツメ两段配声：蓄力 riser 渐强、爆发帧 impact 提到 -8dB',
  },
  {
    prefix: 'emp-tome',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '止め絵的价值在留白：BGM 同步收薄，不配一次性音效；需要余韵时停帧起点压一声 -20dB shimmer',
  },
  {
    prefix: 'ent-smear',
    sfxType: 'whoosh',
    anchor: '收形落定帧',
    durationHint: '100-250ms',
    peakOffsetHint: 'peak 对齐落定帧；文件头提前约 80ms',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'sharp whoosh swish zip fast',
    note: '残影入场配短促锐利 whoosh，方向感与飞入方向一致',
  },
  {
    prefix: 'ent-impact',
    sfxType: 'impact',
    anchor: '冲击帧（反色闪帧）',
    durationHint: '200-500ms',
    peakOffsetHint: '0~+30ms 于冲击帧',
    energy: 3,
    gainDb: -8,
    searchKeywords: 'impact hit slam boom taiko drum',
    note: '冲击帧必配重音；与震屏同帧，全片 ≤2 次',
  },
  {
    prefix: 'ext-obake',
    sfxType: 'whoosh',
    anchor: '退场开始帧',
    durationHint: '150-300ms',
    peakOffsetHint: '起播对齐退场开始，拖尾随残影消散收掉',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'fast whoosh zip out doppler',
    note: '音高下行、拖尾贴合残影拉丝消散',
  },
  {
    prefix: 'trn-ma-beat',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '間拍的价值在安静：BGM 留一拍或收薄，切换帧本身不配音效',
  },
  {
    prefix: 'trn-match-shape',
    sfxType: 'shimmer',
    anchor: '剪影交叉窗中点',
    durationHint: '300-600ms（≈承接窗）',
    peakOffsetHint: '居中于剪影交叉窗',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft shimmer morph swell',
    note: '轮廓承接配柔和微光，可不配',
  },
  {
    prefix: 'trn-dezaki-pan',
    sfxType: 'riser',
    anchor: '三段递进全程',
    durationHint: '1800-3600ms（跨三段）',
    peakOffsetHint: 'peak 对齐第三段落定帧；段间硬切可各补一声 -20dB tick',
    energy: 2,
    gainDb: -14,
    searchKeywords: 'riser swell orchestral build cinematic',
    note: '三回 PAN 用一条长 riser 托三段递进，第三段落定接停帧时收干净',
  },
  {
    prefix: 'cam-kanada',
    sfxType: 'whoosh',
    anchor: '冲拉最快帧',
    durationHint: '250-500ms',
    peakOffsetHint: 'peak 对齐冲拉到位帧；起播提前 10-20ms',
    energy: 2,
    gainDb: -10,
    searchKeywords: 'sharp whoosh lunge zoom aggressive',
    note: '金田冲拉必配锐利 whoosh，与姿态硬跳节奏咬合',
  },
  {
    prefix: 'cho-hero-handoff',
    sfxType: 'whoosh',
    anchor: '新主体接力入场帧',
    durationHint: '250-450ms',
    peakOffsetHint: 'peak 对齐新主体落定帧；文件头提前约 120ms',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft whoosh handoff swap pass',
    note: '一次交接只配一声（给新主体），前主体退位不配声',
  },
  {
    prefix: 'txt-tome',
    sfxType: 'impact',
    anchor: '大字落地帧',
    durationHint: '200-400ms',
    peakOffsetHint: '0~+30ms 于落地帧',
    energy: 3,
    gainDb: -8,
    searchKeywords: 'slam impact stamp taiko hit',
    note: '大字砸入与震屏同帧压重音；停帧期间静默',
  },
  {
    prefix: 'dat-tame',
    sfxType: 'riser',
    anchor: '蓄力起点→点亮帧',
    durationHint: '400-800ms（≈蓄力时长）',
    peakOffsetHint: 'riser 随蓄力起止；点亮帧 0~+30ms 补一声 ding',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft riser tension data reveal ding',
    note: '点亮帧的 ding 是重音，提到 -12dB；一镜只给主数据配',
  },
  // ── 世界运动语法预设映射（匹配按最长前缀，追加于表尾不影响既有规则优先级）──
  {
    prefix: 'ent-anticip',
    sfxType: 'whoosh',
    anchor: '主段入场落定帧',
    durationHint: '200-400ms',
    peakOffsetHint: 'peak 对齐落定帧；文件头提前约 150ms',
    energy: 1,
    gainDb: -14,
    searchKeywords: 'soft whoosh windup swish arrive',
    note: '预备后拉段静默——蓄力不出声，whoosh 只给主段入场',
  },
  {
    prefix: 'ext-anticip',
    sfxType: 'whoosh',
    anchor: '弹射开始帧',
    durationHint: '150-300ms',
    peakOffsetHint: '起播对齐弹射开始帧，拖尾随出画收掉',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'zip whoosh snap out fast cartoon',
    note: '后坐段静默；弹射段配短促锐利 whoosh，音高下行',
  },
  {
    prefix: 'emp-moving',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: 'moving hold 的价值在安静：微动是保持态不是事件，不配一次性音效',
  },
  {
    prefix: 'emp-squash',
    sfxType: 'pop',
    anchor: '压扁最深帧',
    durationHint: '80-180ms',
    peakOffsetHint: '0~+20ms 于压扁最深帧',
    energy: 2,
    gainDb: -14,
    searchKeywords: 'squash thud boing rubber pop soft impact',
    note: '压扁帧压一声软 thud/pop；弹起回正不另配声（一次强调一声）',
  },
  {
    prefix: 'emp-overlap',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '跟随余波是主动作的物理残响，不单独配声——主体落定的音效已覆盖整组',
  },
  {
    prefix: 'cho-stagger-cascade',
    sfxType: 'whoosh',
    anchor: '每波首元素起动帧',
    durationHint: '200-350ms/波（覆盖波内窗）',
    peakOffsetHint: 'peak 对齐各波首元素落定；文件头提前约 100ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh wave cascade group',
    note: '一波一声（全编排 ≤3 声），波内绝不逐条配；后续波音量递减',
  },
  {
    prefix: 'cho-drag',
    sfxType: 'whoosh',
    anchor: '领头元素起动帧',
    durationHint: '300-500ms（覆盖链条追赶窗）',
    peakOffsetHint: 'peak 对齐领头落定；文件头提前约 120ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh trail drag sweep',
    note: '全链只配一声给领头，跟随者是惯性证据不出声',
  },
  {
    prefix: 'cam-push-focus',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '察觉阈以下的纪录片缓推不配一次性音效——氛围由 BGM 底床承担',
  },
  {
    prefix: 'trn-dip',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '压黑的价值在归零：压黑段 BGM 同步收薄至留白，切换本身静默；需要余韵时显影处压一声 -20dB 软 shimmer',
  },
  {
    prefix: 'dat-spotlight',
    sfxType: 'tick',
    anchor: '聚光命中帧',
    durationHint: '30-120ms',
    peakOffsetHint: '0~+20ms 于聚光命中帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft tick ping focus ui spotlight',
    note: '焦点每迁移一次配一声，每镜 ≤3 次；压暗过程不配声',
  },
  {
    prefix: 'txt-typewriter',
    sfxType: 'tick',
    anchor: '每批首字符起敲帧',
    durationHint: '键击循环 ≈ 各批敲字时长',
    peakOffsetHint: '循环起播对齐各批首字符',
    energy: 1,
    gainDb: -20,
    searchKeywords: 'typewriter key tap mechanical keyboard soft',
    note: '按意群批配声（每批一小段极轻键击循环），绝不逐字符配；音量压到旁白之下',
  },
  {
    prefix: 'amb-parallax',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '视差漂移是保活层，由 BGM 底床承担氛围，不配一次性音效',
  },
  // ── 扩展包映射：物理质感 / 节奏音乐性 / 视线引导 / 转场语法 / 数据感知 ──
  ...PHYSICAL_SFX_RULES,
  ...RHYTHM_SFX_RULES,
  ...GAZE_SFX_RULES,
  ...TRANSITION_SFX_RULES,
  ...DATA_PERCEPTION_SFX_RULES,
  // ── 物理演示包映射（phy- 八式，2026-07-20 升格并入主表时逐条补齐）────
  // 语义提炼自各预设 params/narrationSync：碰撞=impact、磁吸咔哒=tick、浮力过冲=软 pop、
  // 摆动=起摆一声轻 whoosh；轨道/波传/齿轮/粒子流四个循环演示是常驻语境层，显式静默（energy 0）。
  {
    prefix: 'phy-orbit-spin',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '轨道环绕是空间语境层（匀角速循环），不配一次性音效；氛围由 BGM 底床承担',
  },
  {
    prefix: 'phy-pendulum-swing',
    sfxType: 'whoosh',
    anchor: '起摆帧（第一个半摆）',
    durationHint: '150-300ms',
    peakOffsetHint: 'peak 对齐第一次过最低点（最快帧）',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh pendulum swing air light',
    note: '只在起摆配一声极轻 whoosh 点题，循环期静默（逐摆配声=节拍器噪声）；讲共振多摆时也只给主摆一声',
  },
  {
    prefix: 'phy-collision-bounce',
    sfxType: 'impact',
    anchor: '接触冻结帧（squash + hit-stop 同帧）',
    durationHint: '150-350ms',
    peakOffsetHint: '0~+30ms 于接触帧（提前会被察觉，绝不迟到）',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'impact knock thud billiard clack hit',
    note: '与形变+顿帧三通道互差 ≤1 帧；演示级中档 impact，别用全片高潮档（-8dB 档留给 ent-impact/sc-impact）',
  },
  {
    prefix: 'phy-wave-propagate',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '波传是常驻演示层（质点原地振动循环），不配一次性音效；需要氛围时由 BGM 低频承担',
  },
  {
    prefix: 'phy-magnet-attract',
    sfxType: 'tick',
    anchor: '接触锁定帧（"咔哒"吸附）',
    durationHint: '40-120ms',
    peakOffsetHint: '0~+20ms 于锁定帧（与吸附高光同帧）',
    energy: 2,
    gainDb: -14,
    searchKeywords: 'magnet snap click latch clack 咔哒',
    note: '锁定+音效+高光三通道互差 ≤1 帧；吸近段静默（引力加速无声，声音只属于锁定一瞬）',
  },
  {
    prefix: 'phy-float-buoyancy',
    sfxType: 'pop',
    anchor: '过冲水线峰值帧',
    durationHint: '80-180ms',
    peakOffsetHint: '0~+20ms 于过冲峰值帧',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft pop bubble bloop water surface boing',
    note: '一次事件一声软 pop（水感 bloop），衰减震荡段不逐次配声——余振是被演示的物理不是新事件',
  },
  {
    prefix: 'phy-gear-mesh',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '齿轮联动是常驻机制演示（匀角速循环），不配一次性音效；需要机械氛围时给一层 -26dB 极轻 mechanism loop 由 BGM 侧处理',
  },
  {
    prefix: 'phy-particle-flow',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '粒子流是常驻语境层（电流/血流/数据流），不配一次性音效；流速响应旁白变化时也不加声——视觉响应已足够',
  },
  // ── shotcraft 移植包映射（sc- 十四式，2026-07-20 升格并入主表时逐条补齐）──
  // 语义提炼自各预设 intent/params/narrationSync 自带的声音知识（逐位锁定"哒"、
  // 闭合冲黑句号、命中帧三通道、末段揭晓同帧等），克制纪律与全库一致。
  {
    prefix: 'sc-digit-roll',
    sfxType: 'tick',
    anchor: '逐位锁定帧（左→右每位一"哒"）',
    durationHint: 'tick×位数（每声 30-80ms）；全体锁定脉冲帧补一声 ding 150ms',
    peakOffsetHint: '各位锁定帧 0~+20ms；ding 对齐整体加深脉冲帧',
    energy: 2,
    gainDb: -16,
    searchKeywords: 'mechanical click ratchet odometer tick counter ding',
    note: '哒-哒-哒节奏即卖点：每位锁定一声、双样本交替防机枪感；滚动期不配声（残影自带悬念），个位的"哒"最重可提至 -12dB',
  },
  {
    prefix: 'sc-sand-fill',
    sfxType: 'custom',
    anchor: '起雨帧→末柱堆满（随粒子雨全程）',
    durationHint: '2000-4000ms（≈落粒全程）；每柱凝固帧可补一声 -18dB tick',
    peakOffsetHint: '0ms 起播随雨起；凝固 tick 对齐实体柱淡入帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'sand pour grain rain patter granular trickle',
    note: '颗粒雨配连续沙落底噪（不逐颗配声——50 颗/柱逐颗即噪声）；数值标签弹出借 dat- 族惯例不另配',
  },
  {
    prefix: 'sc-svg-trace',
    sfxType: 'custom',
    anchor: '描边全程（起笔→闭合）',
    durationHint: '跟随描边时长（约 1330ms）；闭合冲黑帧补一声 -14dB tick',
    peakOffsetHint: '0ms 起播随笔走；闭合 tick 0~+20ms 于冲黑帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'pen writing scribble marker draw ink stroke',
    note: '笔走声随描边起止；闭合冲黑是句号帧，一声轻 tick 打点（与名词重读音节同帧）；交棒淡入段静默',
  },
  {
    prefix: 'sc-skeleton-reveal',
    sfxType: 'whoosh',
    anchor: '换真一拍（涂鸦缩退+骨架弹入的跃迁帧）',
    durationHint: '200-350ms',
    peakOffsetHint: 'peak 对齐骨架弹入落定帧；文件头提前约 100ms',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft whoosh snap transform swap pop',
    note: '三级跃迁只给最重要的"换真一拍"配声；逐行显影期静默（行太多逐行配声=机枪），推近段由 BGM 承担',
  },
  {
    prefix: 'sc-primitive-morph',
    sfxType: 'shimmer',
    anchor: '轮廓变形段（呼吸拍后 800ms morph 全程）',
    durationHint: '600-900ms（≈变形时长）',
    peakOffsetHint: '随变形起止；变形完成帧收干净',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft shimmer morph swell organic grow',
    note: '呼吸拍静默（预备不出声）；变形段柔和微光声，完成帧对齐新概念名词读出；内容淡入不另配',
  },
  {
    prefix: 'sc-marker-underline',
    sfxType: 'custom',
    anchor: '起笔帧→收笔（270-400ms 一笔呵成）',
    durationHint: '250-400ms（≈划线时长）',
    peakOffsetHint: '0ms 起播对齐起笔帧（与关键词重读音节双通道同击）',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'marker squeak felt pen stroke swipe highlighter',
    note: '马克笔摩擦声一笔呵成，起笔正对关键词重读音节；一句只划一词、一屏只此一声',
  },
  {
    prefix: 'sc-impact-feedback',
    sfxType: 'impact',
    anchor: '命中帧（顿帧+反馈物+负片同帧）',
    durationHint: '200-500ms',
    peakOffsetHint: '0~+30ms 于命中帧（提前 1-2 帧起砸、音画同帧落地）',
    energy: 3,
    gainDb: -8,
    searchKeywords: 'impact hit slam boom heavy punch cinematic',
    note: '命中帧必配重音；连发档逐击音量阶梯递增贴合脉冲加码（1.3/1.45/1.6）；负片封顶档全片 ≤1 次、与震屏同帧',
  },
  {
    prefix: 'sc-freeze-annotate',
    sfxType: 'tick',
    anchor: '定格帧（瞬时停格一瞬）',
    durationHint: '40-120ms；圈注描边期可补 265ms 笔刷声 -20dB',
    peakOffsetHint: '0~+20ms 于定格帧（钉输出帧不钉源帧）',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'camera shutter click freeze stop tick',
    note: '定格一瞬一声轻快门/tick（时间被按停的听觉证据）；解冻加速段静默；预设 forbidden 明示音效必须钉输出时间轴',
  },
  {
    prefix: 'sc-spotlight-sweep',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '匀速扫掠是持续性运动（机械探照灯语义），一次性音效读作廉价；部件点名由旁白承担，需要氛围时 BGM 侧给 -22dB 暗场 pad',
  },
  {
    prefix: 'sc-text-mask',
    sfxType: 'riser',
    anchor: '放大接管段（mask scale 1→26 的 1000ms）',
    durationHint: '800-1200ms（≈接管时长）',
    peakOffsetHint: 'peak 对齐接管完成帧（世界铺满全屏一瞬）',
    energy: 2,
    gainDb: -14,
    searchKeywords: 'riser swell cinematic build sub rise',
    note: '字内漂移段静默（读词期不打扰）；放大接管是章节转场级动作配一条短 riser，接管完成帧接本章第一句前收干净',
  },
  {
    prefix: 'sc-segment-build',
    sfxType: 'pop',
    anchor: '末段落位帧（答案揭晓+整字脉冲同帧）',
    durationHint: '80-180ms',
    peakOffsetHint: '0~+20ms 于末段落位帧（视觉识别与听觉揭晓同帧）',
    energy: 1,
    gainDb: -14,
    searchKeywords: 'soft pop snap reveal click resolve',
    note: '点亮期静默吊悬念（16 段逐段配声=机枪+泄底）；只在"认出的那一刻"给一声干净 pop，与答案词读出同帧',
  },
  {
    prefix: 'sc-circle-iris',
    sfxType: 'whoosh',
    anchor: '光圈炸开段（22→2100px 的 1500ms）',
    durationHint: '400-700ms',
    peakOffsetHint: 'peak 对齐扩张过半的最快段；文件头提前约 150ms',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'whoosh bloom open iris expand sweep',
    note: '定睛脉冲段静默（视线引导不出声）；开圈一声 whoosh，圈内圆环 sweep 与数字计数借 dat- 族惯例不另配',
  },
  {
    prefix: 'sc-line-carry',
    sfxType: 'whoosh',
    anchor: '镜头横移段（线与镜头同速的 2s）',
    durationHint: '600-1000ms（盖住横移主段）',
    peakOffsetHint: 'peak 对齐横移中段最快点；框闭合帧可补一声 -18dB tick',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'soft whoosh glide travel pan airy',
    note: '横移段一条软 whoosh 与镜头同曲线；框闭合帧轻 tick 打点（对齐新主题名词）；全片 ≤1 次与预设禁令一致',
  },
  {
    prefix: 'sc-timeline-travel',
    sfxType: 'whoosh',
    anchor: '冲刺段（三段变速的中段最快区）',
    durationHint: '400-800ms（盖住冲刺段）；急停帧补一声 -14dB tick',
    peakOffsetHint: 'peak 对齐冲刺最快点；急停 tick 0~+20ms 于急刹帧',
    energy: 2,
    gainDb: -12,
    searchKeywords: 'whoosh rush fast travel speed wind',
    note: '缓起段静默、冲刺段 whoosh 包络贴变速曲线、急停帧一声 tick（"到了"的听觉句号）；逐格弹卡不逐张配声',
  },
]

export function matchSfxRule(presetId: string): SfxRule | undefined {
  if (!presetId) return undefined
  let best: SfxRule | undefined
  for (const rule of SFX_RULES) {
    if (presetId.startsWith(rule.prefix)) {
      if (!best || rule.prefix.length > best.prefix.length) best = rule
    }
  }
  return best
}

/** 音效类型 → 剪辑师可直接检索的中英文关键词（素材站中英混搜命中率最高） */
export const SFX_TYPE_SEARCH_KEYWORDS: Record<SfxCue['type'], string> = {
  whoosh: 'whoosh 转场呼啸 swish swoosh 嗖',
  pop: 'pop 弹出 气泡音 bubble plop',
  tick: 'tick 滴答 计数声 counter click 咔哒',
  impact: 'impact 重击 撞击 hit boom 砰',
  riser: 'riser 上扬 渐强铺垫 build-up swell',
  ding: 'ding 叮声 提示音 bell chime',
  rumble: 'rumble 低鸣 低频轰鸣 sub bass 隆隆',
  shimmer: 'shimmer 微光 闪烁氛围 sparkle magic',
  custom: '按事件语义检索（如 pencil 铅笔书写 / shutter 快门）',
}

/** 行级检索关键词 = 规则英文素材词 + 类型中英文通用词，直接粘进素材站搜索框 */
export function searchKeywordsOf(row: Pick<SfxCueSheetRow, 'searchKeywords' | 'sfxType'>): string {
  const typeWords = SFX_TYPE_SEARCH_KEYWORDS[row.sfxType]
  if (!row.searchKeywords) return typeWords
  return `${row.searchKeywords}；${typeWords}`
}

export type SfxCueSheetRow = {
  shotSequence: number
  shotId: string
  /** 镜头内事件槽位；manual = 人工在镜头声音里补充的音效 */
  slot: 'entrance' | 'emphasis' | 'exit' | 'transitionOut' | 'camera' | 'manual'
  presetId: string
  sfxType: SfxCue['type']
  anchor: string
  /** 人工音效的镜头内时间点（自动映射行无精确毫秒，锚点见 anchor/peakOffsetHint） */
  atMs?: number
  durationHint: string
  peakOffsetHint: string
  energy: number
  gainDb: number
  searchKeywords: string
  note: string
}

const SLOTS: Array<Exclude<SfxCueSheetRow['slot'], 'manual'>> = ['entrance', 'emphasis', 'exit', 'transitionOut', 'camera']

function presetOfSlot(shot: Shot, slot: Exclude<SfxCueSheetRow['slot'], 'manual'>): string {
  const motion = shot.motion
  if (!motion) return ''
  if (slot === 'transitionOut') return motion.seam?.presetId || motion.transitionOut || ''
  return motion[slot] ?? ''
}

/** 人工音效能量档估算：增益越高越重（无增益按中档） */
function manualEnergy(gainDb: number | undefined): 1 | 2 | 3 {
  if (gainDb === undefined) return 2
  if (gainDb >= -8) return 3
  if (gainDb >= -15) return 2
  return 1
}

/**
 * 生成音效提示单：每镜头按运动槽位查映射表。
 * 克制原则：能量档 0 的规则跳过；自动映射每镜头最多 3 行（能量降序保留）；
 * 人工音效（shot.sound.sfx）是有意为之的覆盖与补充，全部附在该镜头自动行之后、不占 3 行配额。
 */
export function buildSfxCueSheet(project: Pick<Project, 'shots'>): SfxCueSheetRow[] {
  const rows: SfxCueSheetRow[] = []
  for (const shot of project.shots) {
    const shotRows: SfxCueSheetRow[] = []
    for (const slot of SLOTS) {
      const presetId = presetOfSlot(shot, slot)
      if (!presetId) continue
      const rule = matchSfxRule(presetId)
      if (!rule || rule.energy === 0) continue
      shotRows.push({
        shotSequence: shot.sequence,
        shotId: shot.id,
        slot,
        presetId,
        sfxType: rule.sfxType,
        anchor: rule.anchor,
        durationHint: rule.durationHint,
        peakOffsetHint: rule.peakOffsetHint,
        energy: rule.energy,
        gainDb: rule.gainDb,
        searchKeywords: rule.searchKeywords,
        note: rule.note,
      })
    }
    // 每镜头 ≤3 个自动音效：按能量档降序保留最重要的
    shotRows.sort((a, b) => b.energy - a.energy)
    rows.push(...shotRows.slice(0, 3).sort((a, b) => SLOTS.indexOf(a.slot as (typeof SLOTS)[number]) - SLOTS.indexOf(b.slot as (typeof SLOTS)[number])))
    for (const cue of shot.sound?.sfx ?? []) {
      rows.push({
        shotSequence: shot.sequence,
        shotId: shot.id,
        slot: 'manual',
        presetId: '',
        sfxType: cue.type,
        anchor: cue.event || '人工音效',
        ...(cue.atMs !== undefined ? { atMs: cue.atMs } : {}),
        durationHint: '',
        peakOffsetHint: cue.atMs !== undefined ? `镜头内 ${cue.atMs}ms` : '',
        energy: manualEnergy(cue.gainDb),
        gainDb: cue.gainDb ?? -16,
        searchKeywords: '',
        note: cue.note,
      })
    }
  }
  return rows
}

const CUE_SHEET_HEADER_NOTE = '规则：每镜头 ≤3 个音效；同帧最多一个重音效；峰值只允许落在视觉帧后 0-40ms；任何音效不得压过旁白。'

/** 时间点列：人工音效有精确毫秒，自动映射行给峰值锚点描述 */
function timeHintOf(row: SfxCueSheetRow): string {
  if (row.atMs !== undefined) return `${row.atMs}ms`
  return row.peakOffsetHint
}

/** 导出 Markdown 提示单（用户在剪映等外部工具混音时的对照表） */
export function cueSheetToMarkdown(rows: SfxCueSheetRow[]): string {
  const lines = [
    '# 音效提示单',
    '',
    CUE_SHEET_HEADER_NOTE,
    '',
    '| 镜头 | 槽位 | 预设 | 音效类型 | 事件锚点 | 时间点 | 素材时长 | 能量 | 增益 | 建议素材关键词 | 备注 |',
    '|---|---|---|---|---|---|---|---|---|---|---|',
  ]
  const escape = (text: string) => text.replace(/\|/g, '\\|')
  for (const row of rows) {
    lines.push(
      `| ${String(row.shotSequence).padStart(2, '0')} | ${row.slot} | ${row.presetId} | ${row.sfxType} | ${escape(row.anchor)} | ${escape(timeHintOf(row))} | ${escape(row.durationHint)} | ${row.energy} | ${row.gainDb}dB | ${escape(searchKeywordsOf(row))} | ${escape(row.note)} |`,
    )
  }
  return lines.join('\n')
}

const CSV_COLUMNS = ['镜头', '槽位', '预设', '音效类型', '事件锚点', '时间点', '素材时长', '能量', '增益dB', '建议素材关键词', '备注']

function csvCell(value: string | number): string {
  const text = String(value)
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

/** 导出 CSV 提示单（Excel/剪映可直接打开；带 BOM 防中文乱码） */
export function cueSheetToCsv(rows: SfxCueSheetRow[]): string {
  const lines = [CSV_COLUMNS.map(csvCell).join(',')]
  for (const row of rows) {
    lines.push(
      [
        String(row.shotSequence).padStart(2, '0'),
        row.slot,
        row.presetId,
        row.sfxType,
        row.anchor,
        timeHintOf(row),
        row.durationHint,
        row.energy,
        row.gainDb,
        searchKeywordsOf(row),
        row.note,
      ].map(csvCell).join(','),
    )
  }
  return `\ufeff${lines.join('\r\n')}`
}

// ══════════════════════════════════════════════════════════════════
// 声音句式（sound phrase）维度——纯增量导出，不改动上方任何既有导出。
// 方法论移植自 05video-shotcraft参考/references/sound-design.md（模板片实战）：
// 单发音效回答「这个动作是什么声音」，声音句式回答「这一段强调的能量怎么起承转合」。
// 科普片语境校准：配音是主角，句式只服务全片 1-2 个「重点强调时刻」，
// 其余时间 SFX 维持上表的克制纪律（每镜 ≤3、能量 0 静默）。
// ══════════════════════════════════════════════════════════════════

/** 声型定义：一类声音在句式中扮演的角色（时长/能量/时机/防滥用纪律） */
export type SoundPhraseTone = {
  /** 声型 id（句式与提示词用它引用） */
  id: 'riser' | 'impact' | 'sparkle' | 'whoosh' | 'tick'
  /** 落到 SfxCue['type'] 枚举的哪一档（sparkle 归入 shimmer） */
  sfxType: SfxCue['type']
  name: string
  /** 素材时长建议 [minMs, maxMs]（科普片口径；宣传片 riser 可到 4800ms） */
  durationRangeMs: [number, number]
  /** 能量档 1=轻 2=中 3=重（与 SfxRule.energy 同尺） */
  energy: 1 | 2 | 3
  /** 使用时机（编导语言） */
  when: string
  /** 防滥用纪律（违反即听感廉价） */
  discipline: string
  /** 素材站检索关键词 */
  searchKeywords: string
}

/**
 * 五声型速查表（SOUND_PHRASES）：riser 预告 / impact 落点 / sparkle 尾韵 / whoosh 摩擦 / tick 轻点。
 * 时长与能量参数来自模板片定稿实测（riser-cine 4.81s、impact-cine 4.06s@vol0.55、sparkle 4.55s，
 * 收束句式 riser→35f→impact→25f→sparkle），按科普片「配音让位」原则压缩了时长上限。
 */
export const SOUND_PHRASES: SoundPhraseTone[] = [
  {
    id: 'riser',
    sfxType: 'riser',
    name: '上升铺垫（预告）',
    durationRangeMs: [400, 1500],
    energy: 2,
    when: '重点结论/章节高潮的落点之前渐强蓄力，告诉耳朵「大事将至」；起点提前落点 800-1200ms',
    discipline: 'riser 必须有落点——后面必接 impact 或揭示，空 riser 是对观众的欺骗；全片 ≤3 条；音量渐强但峰值让位给随后的 impact',
    searchKeywords: 'riser build-up swell cinematic 渐强铺垫',
  },
  {
    id: 'impact',
    sfxType: 'impact',
    name: '重音落点',
    durationRangeMs: [200, 600],
    energy: 3,
    when: '关键结论落定帧/章节 stamp/爆点：全片响度峰值给它；峰值压视觉落定帧后 0-40ms',
    discipline: '全片大 impact 只许 2-3 处（开题/高潮/收尾），一帧只许一个重音；连续强调禁止三个相同 impact 连发——改用句式（riser→impact→sparkle）',
    searchKeywords: 'impact hit slam boom cinematic 重击 落地',
  },
  {
    id: 'sparkle',
    sfxType: 'shimmer',
    name: '光效尾韵',
    durationRangeMs: [500, 1500],
    energy: 1,
    when: 'impact 之后 700-1000ms（约 20-30 帧）进入的余韵光效；也用于 reveal 扫光',
    discipline: '只跟在 impact/揭示之后收尾，不单独当强调用；音量压在 impact 之下一档，让能量自然衰减',
    searchKeywords: 'sparkle shimmer magic sweep 微光 闪烁',
  },
  {
    id: 'whoosh',
    sfxType: 'whoosh',
    name: '运动摩擦',
    durationRangeMs: [200, 500],
    energy: 2,
    when: '运镜/入退场/元素飞行的空气摩擦声，peak 对齐落定帧、文件头提前 100-200ms',
    discipline: '方向感与运动方向一致；连续 whoosh 必须换样本或变音量，同一样本原样连发立刻听出复读机',
    searchKeywords: 'whoosh swish swoosh 呼啸 嗖',
  },
  {
    id: 'tick',
    sfxType: 'tick',
    name: '轻点计数',
    durationRangeMs: [30, 150],
    energy: 1,
    when: '计数滚动/清单逐项落位/聚光命中的轻质点缀，一发对一个视觉小事件',
    discipline: '每镜 ≤3 次防琐碎；连发落位（≥3 发）必须执行防机枪感三招（见 ANTI_MACHINE_GUN_RULES）',
    searchKeywords: 'tick ping click counter 滴答 咔哒',
  },
]

/** 按声型 id 查定义（句式渲染与提示词组装用） */
export function soundPhraseToneOf(id: SoundPhraseTone['id']): SoundPhraseTone {
  const tone = SOUND_PHRASES.find((item) => item.id === id)
  if (!tone) throw new Error(`未知声型 id：${id}`)
  return tone
}

/** 声音句式：多个声型按固定时序组合成的「能量起承转合」单元 */
export type SoundPhraseCombo = {
  id: string
  name: string
  /** 声型时序结构（→ 表示先后） */
  structure: string
  /** 适用场景 */
  when: string
  /** 科普片（配音驱动）适配说明 */
  scienceNote: string
}

/**
 * 声音句式表：连续的强调不是 N 个相同重音，而是「预告→落点→尾韵」的能量句子。
 * 模板片实证：riser→impact→sparkle 是定稿后唯一从未改动的段落句式（f945→f980→f1005）。
 */
export const SOUND_PHRASE_COMBOS: SoundPhraseCombo[] = [
  {
    id: 'riser-impact-sparkle',
    name: '收束三段式',
    structure: 'riser 预告（落点前 800-1200ms 渐强）→ impact 落点（峰值压视觉落定帧后 0-40ms）→ sparkle 尾韵（impact 后 700-1000ms 进）',
    when: '章节高潮/全片结论/最大数字揭示——凡是「连续三拍强调同一件事」的段落，用这个句式替代三个相同 impact',
    scienceNote: '科普片全片只用 1-2 次，riser 压在旁白蓄势句下（-16dB 起），impact 借旁白句间停顿落下不压词；BGM ducking 窗口外的静默段是它最好的舞台',
  },
  {
    id: 'impact-hold',
    name: '落定即静默',
    structure: 'impact 落点 → ≥500ms 无新声音事件的静默呼吸（BGM 收薄或维持底床）',
    when: '关键结论 stamp 落地之后：静默是重音的一部分，紧跟新声音会偷走它的重量',
    scienceNote: '与节拍纪律的尾拍静默（500ms 禁新 enter）同构：声画一起 hold，观众在这里完成理解',
  },
  {
    id: 'burst-run',
    name: '连发词组',
    structure: '2-6 发短音（pop/tick）按防机枪感三招落位；间隔 <80ms 密到糊成一片时，整段改配一条 swoosh 淡出',
    when: '清单逐项落入/元素批量入场/马赛克逐格——「数得出来的节奏」才逐发配，糊掉的个体耳朵分辨不出',
    scienceNote: '科普片列举组已有「整组一声」纪律（cho- 规则）；确需逐发时（≤6 项且旁白逐项读出）才启用本句式',
  },
  {
    id: 'soft-transition',
    name: '软转场一发',
    structure: '场景切入帧一发 transition/whoosh，不叠加、不连发',
    when: '普通场景切换：一次切换一声就够，叠两声以上观众只听到浑浊',
    scienceNote: '科普片默认句式；章节级大转场才升级为收束三段式（全片限 1-3 次）',
  },
]

/**
 * 防机枪感三招（模板片实证，不靠 playbackRate 变调）：
 * 同类元素连发时同一样本等间隔等音量重复 = 机枪感/复读机感，观众瞬间出戏。
 * 目标听感：连发段落是「数得出来的节奏」，不是机械复读。
 */
export const ANTI_MACHINE_GUN_RULES: readonly string[] = [
  '双样本交替：连发用两个近似样本 A/B/A/B 轮流，杜绝同一文件原样连发（模板片 deck-deal 8 连发即双样本交替）',
  '音量阶梯递减：沿序列线性衰减制造距离感——如 6 连发音量 0.40→0.37→0.34→0.31→0.28→0.25（每发约 -1~-2dB）',
  '间隔跟随动画曲线：连发间隔贴画面加速节拍收缩（如 8 帧→3 帧）；密到分辨不出个体时主动让声音淡出成一条 swoosh，不逐个配音——耳朵和眼睛一样分辨不出糊掉的个体',
] as const

/**
 * 声音句式提示词段落（beat-generator 系统提示词引用，单一真相源）：
 * 指导 AI 在编排节拍时用句式思维写 note 里的声音建议，而不是逐拍孤立配声。
 */
export function soundPhrasePromptSection(): string {
  const riser = soundPhraseToneOf('riser')
  const impact = soundPhraseToneOf('impact')
  return [
    '声音句式纪律（节拍编排时同步考虑声音层，建议写进对应节拍的 note）：',
    `- 连续强调三连拍（同一结论的递进强调）编排成「riser 预告→impact 落点→sparkle 尾韵」三段式，禁止三个相同 impact 连发；riser 起点提前落点 800-1200ms（${riser.name}全片 ≤3 条），impact 是响度峰值（${impact.name}全片 ≤2-3 处），sparkle 在 impact 后 700-1000ms 收尾`,
    '- 连发元素入场（列举逐项/批量落位 ≥3 发）的 SFX 建议注明「双样本交替 + 音量阶梯递减」；间隔密到 <80ms 糊成一片时整段改配一条 swoosh 淡出，不逐个配音',
    '- 关键结论落定的 impact 之后 hold ≥500ms 静默呼吸：不排新声音事件，静默是重音的一部分',
  ].join('\n')
}
