/**
 * 节奏与音乐性运动预设包（本文件不自行注册：由主线合并进 BUILTIN_MOTION_PRESETS 与 SFX_RULES 表尾）。
 * 把音乐节奏思维引入运动库：断奏/连奏/重拍/三连音/渐快/渐慢/切分/休止/逐词打拍/节拍步进。
 *
 * 数值出处（2026-07-20 调研）：
 * - BPM→ms 换算：一拍 = 60000 ÷ BPM —— 60 BPM=1000ms、90≈667ms、100=600ms、120=500ms、150=400ms；
 *   音符时值：八分音符=拍÷2、十六分=拍÷4、附点=×1.5、三连音单位=拍÷3（120 BPM≈167ms、90 BPM≈222ms）
 *   （diamondaudiocity / vibesdj BPM-to-ms 换算表）。
 * - 音乐术语→动画迁移：staccato=短促分离、落定即静止；legato=平滑连贯、无缝一口气；accelerando=渐快、
 *   ritardando=渐慢；fermata=延长停顿（Animation Mentor "Animation as Visual Music"、advids 12 种
 *   pacing/rhythm 类型、saxteacheruk 音乐术语表、clementstheory changing tempo）。
 * - 节拍剪辑纪律：不逐拍切（frantic），大切只压 downbeat；视觉处理滞后于听觉——切点/视觉 hit 提前
 *   1-2 帧（33-67ms）更"在拍"；off-beat 刻意错拍制造张力、回到正拍即释放
 *   （beat2cut beat-sync guide、FilmDaft rhythmic editing、datafield "Why They Watch" Ch.20）。
 * - kinetic typography：每词可读底线 ≥12 帧@30fps=400ms；词必须落在音节/鼓点/重音上；次级层错 2-4 帧
 *   （studio7mm kinetic typography、cliptoolkit lyric video guide）。
 * - swing/切分：切分=错后半拍（120 BPM 半拍=250ms）；swing 50%=平直、66%=完美三连音摆动
 *   （mslinn microtiming、richardbrunermusic syncopation & swing）。
 *
 * 与既有语汇的差异化：日式間拍 trn-ma-beat 是 200-400ms 的仪式性留白（每分钟 ≤2 次），本包 trn-rest-cut
 * 是 150-300ms、按 BPM 量化、可连续使用的"休止符"节奏工具；emp-accent-pulse 无预备直接 80ms 冲峰，
 * 本包 emp-beat-accent 带 80-120ms 指挥预备拍（anacrusis 弱起）；txt-word-by-word 词间隔贴语速
 * （80-120ms），本包 txt-beat-word 量化到 BPM 拍网格（400-1000ms/词）。
 * 本库 30fps 惯例：1 帧≈33ms。
 */
import type { z } from 'zod'
import type { MotionPresetSchema } from '@/lib/contracts'
import type { SfxRule } from '@/lib/library/sfx-map'

export const RHYTHM_MOTION_PRESETS: Array<z.input<typeof MotionPresetSchema>> = [
  // ── entrance ──────────────────────────────────────────────
  {
    id: 'ent-stacc-pop',
    name: '断奏点入',
    nameEn: 'Staccato Pop In',
    category: 'entrance',
    intent: 'staccato 断奏语义的点状登场：元素短促干脆地硬入落定，无过冲无余韵——像断奏音符"触键即离"。科普片列表逐项、要点清单、快节奏段落连续小元素的登场首选，与旁白的顿挫感逐项咬合。',
    energy: 'high',
    durationMs: { min: 150, max: 250, recommended: 200 },
    easing: 'power4.out（硬入急止，无回弹）',
    params: '入场 150-250ms（=100-120 BPM 的十六分到八分音符：120 BPM 八分=250ms、100 BPM 十六分=150ms）；位移 ≤24px 或 scale 94→100% 微放；严禁过冲——断奏的辨识度就在"落定即静止"；连续列举时项间隔取半拍 200-300ms、每项时值一致（等时值断奏）；opacity 在前 50% 补满',
    applicableTo: ['图标', '正文', '卡片'],
    narrationSync: '每项落定帧压在旁白列举项的重读音节上（提前 1-2 帧，宁早勿晚——视觉 hit 提前 33-67ms 更"在拍"）；列举均匀时项间隔即半拍，与语速同拍',
    forbidden: ['带过冲或回弹（断奏无余韵，落定即静止）', '单项超过 300ms（拖长就成了连奏）', '项间隔不等造成节奏散乱（断奏的力量在等时值）', '与长呼吸连奏元素同帧登场（音乐语义打架）'],
    promptFragment: 'element snaps in crisply within a sixteenth-note beat and stops dead, staccato detached, no overshoot no lingering tail',
    gsapHint: 'gsap.from(items, { scale: 0.94, opacity: 0, duration: 0.2, ease: "power4.out", stagger: 0.25 })（stagger=半拍 250ms@120BPM，等时值；绝不加任何回弹类缓动）',
    builtIn: true,
  },
  {
    id: 'ent-legato-flow',
    name: '连奏流入',
    nameEn: 'Legato Flow In',
    category: 'entrance',
    intent: 'legato 连奏语义的绵长登场：元素以一条不间断的长呼吸曲线流入，全程无停顿无棱角——像弦乐连弓一口气拉满。科普片抒情段、回顾段、诗意收尾的主视觉登场，与舒缓 BGM 的乐句同呼吸。',
    energy: 'calm',
    durationMs: { min: 800, max: 1200, recommended: 1000 },
    easing: 'power2.inOut（单条长呼吸 S 曲线）',
    params: '时长 800-1200ms（=60-75 BPM 的一整拍到一拍半：60 BPM 一拍=1000ms）；位移 60-120px 走弧线路径（弧偏 10-15%）或 scale 96→100% 缓张；单段曲线一气呵成不得分段（连奏禁断点）；opacity 随位移前 70% 缓慢补满；可叠 ≤1° 极缓旋正',
    applicableTo: ['图像', '标题', '全场景'],
    narrationSync: '与旁白整句的呼吸同起止——起点在句首吸气处，落定在句尾收音处；不对齐单词，对齐乐句',
    forbidden: ['中途停顿或分段（连奏一口气到底）', '带过冲落定（连奏收在渐弱不收在重音）', '快节奏列举段使用（能量错配）', '与断奏元素同帧登场（音乐语义打架）'],
    promptFragment: 'element flows in on one long unbroken breath curve, legato smooth with no stops, settling gently like a bowed phrase',
    gsapHint: 'gsap.from(el, { x: -90, y: 20, opacity: 0, duration: 1.0, ease: "power2.inOut" })（单条长 tween 禁拆分；路径带 10-15% 弧偏）',
    builtIn: true,
  },

  // ── emphasis ──────────────────────────────────────────────
  {
    id: 'emp-beat-accent',
    name: '重拍强调',
    nameEn: 'Downbeat Accent',
    category: 'emphasis',
    intent: '指挥预备拍语义的单次重音：正拍脉冲前先给 80-120ms 反向微缩"预备拍"（指挥棒抬起），观众被暗示"重音要来了"，随即 scale 冲峰压在口播重音上。带预告的重拍比裸脉冲命中感更强，科普金句核心词、结论点题的默认强调。',
    energy: 'medium',
    durationMs: { min: 300, max: 600, recommended: 420 },
    easing: 'power1.in（预备拍）→ power3.out（正拍冲峰）→ power2.inOut（回落，三段式）',
    params: '预备拍 80-120ms：scale 100→97-98% 微缩（anacrusis 弱起，幅度是信号不是表演）；正拍段 80-100ms 冲至 106-108%，峰值帧=口播重读音节（提前 1-2 帧，绝不迟到）；回落 200-280ms 缓释；总窗 300-600ms 小于一拍（60-120 BPM 一拍=1000-500ms）；opacity/颜色不参与',
    applicableTo: ['标题', '图标', '卡片', '数据图表'],
    narrationSync: '预备拍起点提前重读音节约 200ms，峰值帧对齐重读音节（视觉 hit 提前 1-2 帧更"在拍"）；一句只压一个重拍，与 BGM 正拍重合时效果加倍',
    forbidden: ['无预备直接冲峰（那是 emp-accent-pulse，预备拍是本预设的身份）', '峰值迟到于重读音节（重音只许提前不许迟到）', '每拍都压（重音死亡）', '预备幅度超过 4%（预备是暗示不是动作）'],
    promptFragment: 'a conductor-style upbeat: the element dips two percent as wind-up, then punches to peak exactly on the stressed syllable and eases back',
    gsapHint: 'tl.to(el, { scale: 0.975, duration: 0.1, ease: "power1.in" }).to(el, { scale: 1.07, duration: 0.09, ease: "power3.out" }).to(el, { scale: 1, duration: 0.24, ease: "power2.inOut" })（峰值帧=重读音节帧，整体提前 1-2 帧）',
    builtIn: true,
  },
  {
    id: 'emp-triplet-tap',
    name: '三连音敲击',
    nameEn: 'Triplet Tap',
    category: 'emphasis',
    intent: '三连音语义的三次递进敲击：元素连敲三下，时值均分一拍、幅度递进（crescendo），第三击最重收在重音上——科普"第一、第二、第三"三点论证的专用强调，数字"3"出现时的视觉双关。',
    energy: 'medium',
    durationMs: { min: 450, max: 900, recommended: 600 },
    easing: 'power2.out（每击冲起）→ power2.in（每击回落，三击等时值）',
    params: '三击等时值间隔 170-220ms（=90-120 BPM 一拍÷3：120 BPM 三连音单位≈167ms、90 BPM≈222ms）；幅度递进 103%→105%→108%（第三击=真重音，前两击是助跑）；每击 scale 冲起后立即回落（击间不留驻留）；第三击可带 ≤4% 过冲落定收尾；opacity/颜色不参与',
    applicableTo: ['图标', '标题', '卡片', '数据图表'],
    narrationSync: '三击分别压在"第一/第二/第三"或三个并列词的重读音节上；语速不齐时锚定第三击对齐最后一项重音，前两击按等时值倒推',
    forbidden: ['三击等幅（没有递进就没有方向，第三击必须最重）', '击间驻留拖长（三连音时值均分，拖长变三次独立脉冲）', '超过三击（四击以上是颤音不是三连音）', '一镜连用两组（修辞重复即贬值）'],
    promptFragment: 'three quick taps evenly dividing one beat like a triplet, each stronger than the last, the third landing hardest on the accent',
    gsapHint: '[1.03, 1.05, 1.08].forEach((s, i) => tl.to(el, { scale: s, duration: 0.09, ease: "power2.out" }, i * 0.19).to(el, { scale: 1, duration: 0.09, ease: "power2.in" }, i * 0.19 + 0.09))（击间隔 190ms≈105 BPM 三连音单位）',
    builtIn: true,
  },

  // ── choreography ──────────────────────────────────────────
  {
    id: 'cho-accel-cascade',
    name: '渐快级联',
    nameEn: 'Accelerando Cascade',
    category: 'choreography',
    intent: 'accelerando 渐快语义的群组编排：多元素依次入场，间隔从 240ms 逐级收缩到 80ms——节奏越来越密，推进感与紧迫感自己长出来。科普"越来越多/越来越快"的列举、证据堆叠、高潮前的蓄势铺排专用。',
    energy: 'high',
    durationMs: { min: 600, max: 1200, recommended: 900 },
    easing: 'power3.out（单元素统一；渐快由间隔序列承担）',
    params: '间隔序列按 ≈0.75 等比收缩：240→180→135→100→80ms（相邻比恒定才是感知上的均匀加速，对应约 60→150 BPM 的连续 accelerando）；元素数 4-6 个（3 个读不出加速、7 个以上过载）；单元素入场 200-280ms 同缓动同时长；末元素落定即整组重音，可带 ≤4% 过冲',
    applicableTo: ['卡片', '图标', '正文', '数据图表'],
    narrationSync: '首元素对齐列举起点，末元素落定压在结论词或"全部/所有"这类收束词的重音上；旁白语速渐快时同步咬合',
    forbidden: ['间隔等差递减（等差感知上先急后缓，必须等比）', '渐快方向倒挂（间隔变长就成了 ritardando）', '单元素时长跟着变（变的是间隔不是时值，时值一变节奏就散）', '末元素无重音落点（加速必须有目的地）'],
    promptFragment: 'elements cascade in with intervals tightening from 240ms down to 80ms, an accelerando rush building momentum toward the final landing accent',
    gsapHint: 'items.forEach((el, i) => tl.from(el, { y: 30, opacity: 0, duration: 0.24, ease: "power3.out" }, [0, 0.24, 0.42, 0.555, 0.655, 0.735][i]))（显式等比 gaps 240→80ms；或 stagger: { amount: 0.74, ease: "power2.out" } 近似渐快——stagger ease 用 out 族即间隔递缩）',
    builtIn: true,
  },
  {
    id: 'cho-ritard-line',
    name: '渐慢收束',
    nameEn: 'Ritardando Line',
    category: 'choreography',
    intent: 'ritardando 渐慢语义的群组收束：多元素依次落位，间隔从 80ms 逐级拉长到 240ms——节奏越来越疏，乐句"渐慢终止"的收尾感。科普章节结尾的要点回收、结论前的松弛铺垫、片尾元素归位专用。',
    energy: 'calm',
    durationMs: { min: 600, max: 1400, recommended: 1000 },
    easing: 'power2.out（单元素统一；渐慢由间隔序列承担）',
    params: '间隔序列按 ≈1.33 等比拉长：80→105→140→185→240ms（accelerando 的镜像，感知上均匀减速）；元素数 4-6 个；单元素入场/落位 240-320ms 同缓动；末元素间隔最长——那口"最后的气"就是收束重音；整组完成后留 ≥400ms 静场（渐慢之后必有休止）',
    applicableTo: ['卡片', '图标', '正文', '图像'],
    narrationSync: '与旁白语速渐缓同步；末元素落定对齐句尾收音或"以上就是"类收束语，之后旁白留白一拍',
    forbidden: ['间隔渐短（方向反了就是 accelerando）', '末元素后立刻接新动作（渐慢的意义在收束，收完必须留白）', '高潮推进段使用（能量错配，渐慢是刹车不是油门）', '单元素时长跟着拉长（只变间隔不变时值）'],
    promptFragment: 'elements settle one by one with widening intervals from 80ms to 240ms, a ritardando wind-down easing the section to rest',
    gsapHint: 'gsap.from(items, { y: 24, opacity: 0, duration: 0.28, ease: "power2.out", stagger: { amount: 0.75, ease: "power2.in" } })（stagger ease 用 in 族即间隔递增渐慢；显式 gaps [0, 0.08, 0.185, 0.325, 0.51, 0.75]）',
    builtIn: true,
  },
  {
    id: 'cho-sync-offbeat',
    name: '切分错拍',
    nameEn: 'Syncopated Offbeat',
    category: 'choreography',
    intent: 'syncopation 切分语义的错拍编排：主体压正拍入场，辅助元素刻意错后半拍（约 250ms）才跟进——打破"一起到"的预期，俏皮感与活力从错位里长出来。轻松科普、生活化举例、反差幽默段的群组登场。',
    energy: 'medium',
    durationMs: { min: 500, max: 1000, recommended: 700 },
    easing: 'power3.out（主体与辅助同缓动，错的是拍点不是性格）',
    params: '主体入场落定帧=正拍（对齐旁白重音或 BGM 正拍）；辅助元素起动刻意延后半拍 200-300ms（120 BPM 半拍=250ms——不是 60-120ms 常规错峰，错足半拍才读得出"故意"）；辅助幅度 ≤主体 50%；辅助 ≤3 个、彼此再错 60-80ms；整组总窗 ≤1s',
    applicableTo: ['卡片', '图标', '图像', '正文'],
    narrationSync: '主体落定对齐句子重音（正拍）；辅助落在重音后的弱拍上，像和声乐器的反拍应答；俏皮语气段专用',
    forbidden: ['辅助延迟不足 150ms（读成普通错峰，失去"故意错开"的辨识度）', '辅助延迟超过 400ms（脱节，不是切分是掉队）', '主体不在正拍上（切分的前提是有正拍参照）', '庄重结论段使用（切分是俏皮语气，能量错配）'],
    promptFragment: 'the hero lands on the downbeat while sidekick elements deliberately enter half a beat late, a playful syncopated offbeat answer',
    gsapHint: 'tl.from(hero, { y: 40, opacity: 0, duration: 0.32, ease: "power3.out" }).from(subs, { y: 20, opacity: 0, duration: 0.26, ease: "power3.out", stagger: 0.07 }, "+=0.25")（"+=0.25"即错后半拍@120BPM）',
    builtIn: true,
  },

  // ── transition ────────────────────────────────────────────
  {
    id: 'trn-rest-cut',
    name: '休止切换',
    nameEn: 'Rest-Note Cut',
    category: 'transition',
    intent: '音乐休止符语义的切换标点：切换前全画面静止 150-300ms（约一个八分休止符）再硬切——像乐句间的换气，给上一镜一个干脆的顿挫收口。与間拍（trn-ma-beat）的区别：更短、按 BPM 量化、可连续使用，是节奏工具不是仪式；科普列举段逐项切换、快节奏推进段的标准接缝。',
    energy: 'medium',
    durationMs: { min: 150, max: 300, recommended: 250 },
    easing: 'none（静止与硬切都无曲线）',
    params: '前镜动作 settle 后静止 150-300ms（120 BPM 八分休止=250ms、100 BPM 十六分休止×2=300ms；保留 ≤±0.5% 呼吸豁免死帧），随后 0 帧硬切；同一段落内休止时长保持恒定（等时值休止形成可预期节奏）；可连续使用形成"乐句-休止-乐句"链；BGM 不必收薄（休止在画面不在音轨）',
    applicableTo: ['全场景'],
    narrationSync: '静止段卡在句读换气处，切换帧对齐下一句第一个重音的前 1-2 帧；旁白密集时休止取短值 150ms',
    forbidden: ['静止超过 400ms（那是間拍 trn-ma-beat 的领域，休止符要短）', '同段落内休止时长忽长忽短（等时值才有节奏感）', '静止段有元素在动（休止要静得干净）', '与叠化混用（休止符配硬切，软过渡会抹掉顿挫感）'],
    promptFragment: 'the frame holds perfectly still for an eighth-rest beat around 250ms, then a clean hard cut, a musical rest before the next phrase',
    gsapHint: '前镜时间线末尾插空拍 tl.to({}, { duration: 0.25 })（=八分休止@120BPM，期间 idle 压到 ±0.5% 以下）再硬切；同段落各缝共用同一休止时长',
    builtIn: true,
  },

  // ── text ──────────────────────────────────────────────────
  {
    id: 'txt-beat-word',
    name: '逐词打拍',
    nameEn: 'Word On Beat',
    category: 'text',
    intent: '节拍量化的逐词登场：字幕逐词浮现，但不跟语速跟节拍——每词恰好占一拍，词的落定帧就是拍点，像歌词字幕在打拍子。科普金句、口号、片头 hook 句专用；与 txt-word-by-word 的区别：后者贴语速（80-120ms 词间隔），本预设量化到 BPM 拍网格（400-1000ms/词），音乐感优先于语流感。',
    energy: 'medium',
    durationMs: { min: 400, max: 1000, recommended: 600 },
    easing: 'power3.out（拍点硬、身段软，每词独立打拍）',
    params: '词间隔=一拍：60-150 BPM 对应 1000-400ms/词（推荐 100 BPM=600ms）；每词入场 150-250ms 内完成（时值的 25-40%），余下时间驻留在拍上——先到、站稳、等下一拍；每词落定可带 2-4% 微 pop 作拍点；句长 ≤8 词（超过 8 拍观众失去耐心）；整句读完后停留 ≥2 拍',
    applicableTo: ['标题', '正文'],
    narrationSync: '词的落定帧压在 BGM 拍点上；旁白与 BGM 拍点不合时以 BGM 为准（本预设音乐优先）；无 BGM 时按旁白重音自建 500-600ms 拍网格',
    forbidden: ['词间隔跟随语速忽快忽慢（量化到拍网格是本预设的身份）', '词间隔低于 400ms（每词 ≥12 帧@30fps 的可读底线）', '句长超过 8 词（打拍子的句子必须短）', '词入场占满整拍（必须留驻留段，拍点才立得住）'],
    promptFragment: 'caption words land one per musical beat on a strict BPM grid, each word popping softly on its beat like lyric captions keeping time',
    gsapHint: 'gsap.from(words, { y: 26, opacity: 0, duration: 0.2, ease: "power3.out", stagger: 0.6 })（stagger=一拍 600ms@100BPM，等拍网格；词落定帧=拍点，对齐 BGM 网格）',
    builtIn: true,
  },

  // ── data ──────────────────────────────────────────────────
  {
    id: 'dat-tempo-ticker',
    name: '节拍计数',
    nameEn: 'Tempo Ticker',
    category: 'data',
    intent: '节拍器语义的数字步进：数字不连续滚动，按固定节拍一格一格跳（每步一拍或半拍），像节拍器/翻页钟在读秒——科普倒计时、年份推进、步骤序号、"第 N 天"的时间叙事专用。与 dat-number-roll 的区别：roll 是连续减速滚落，本预设是等时值离散步进，每一步都是可感的拍点。',
    energy: 'medium',
    durationMs: { min: 1000, max: 3000, recommended: 2000 },
    easing: 'steps 硬跳（节拍器量化语义，匀速豁免）；末步 power2.out 微 pop',
    params: '步进间隔=一拍 500-1000ms（60-120 BPM）或半拍 250-500ms（密集倒计时）；步数 4-8 步（3 步读不出节奏、9 步以上疲劳）；每步数字硬跳零补间 + 同帧 2-3% scale 微 pop；间隔严格等时值（节拍器不许 rubato）；末步间隔可拉长 1.5 倍（附点时值）作落定重音，同帧换强调色',
    applicableTo: ['数据图表', '标题', '卡片'],
    narrationSync: '末步落定对齐旁白读出最终数字的重音；中间步不必逐一对齐旁白（节拍器自走）；旁白读数密集时步进间隔取旁白词间隔的整数倍',
    forbidden: ['步进间隔不等（节拍器的身份就是等时值）', '步间加缓动滑移（步进必须硬跳，滑了就是 dat-number-roll）', '步数超过 8（等待疲劳）', '与 dat-number-roll 同屏混用（两种时间语义打架）'],
    promptFragment: 'the number ticks upward in hard discrete steps on a fixed beat like a metronome, the final step landing longer and heavier as the accent',
    gsapHint: 'gsap.to(num, { innerText: target, duration: 2, ease: "steps(4)", snap: { innerText: 1 } })（steps 数=拍数、等时值；每步同帧 scale 1.02 微 pop；末步间隔 ×1.5 附点收尾并换强调色）',
    builtIn: true,
  },
]

/**
 * 节奏包音效映射规则（结构对齐 sfx-map.ts 的 SfxRule；由主线追加到 SFX_RULES 表尾）。
 * 匹配按最长前缀：本表前缀均为 8-10 字符的包内专属段（ent-stacc/cho-accel/…），
 * 不与既有规则（ent-pop/cho-/txt-/dat- 等）冲突、也不误伤既有预设。
 * 静默类（能量档 0）显式映射：连奏与休止的价值在安静，不配一次性音效。
 */
export const RHYTHM_SFX_RULES: SfxRule[] = [
  {
    prefix: 'ent-stacc',
    sfxType: 'pop',
    anchor: '每项落定帧',
    durationHint: '40-80ms/声',
    peakOffsetHint: '0~+20ms 于各项落定帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'short dry pop click ui staccato',
    note: '断奏配极短干声（无尾音素材）；连续列举 ≤4 声，超出只配首末两项',
  },
  {
    prefix: 'ent-legato',
    sfxType: 'shimmer',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '连奏的价值在绵延无棱角：默认静默，呼吸由 BGM 乐句承担；确需氛围时起点压一条 -20dB 软 shimmer',
  },
  {
    prefix: 'emp-beat',
    sfxType: 'tick',
    anchor: '正拍冲峰峰值帧',
    durationHint: '30-100ms',
    peakOffsetHint: '0~+20ms 于峰值帧；预备拍段静默',
    energy: 1,
    gainDb: -16,
    searchKeywords: 'tick accent downbeat hit ui',
    note: '预备拍不出声（蓄势静默），只给正拍峰值配一声；与 BGM 正拍重合时可省略不配',
  },
  {
    prefix: 'emp-triplet',
    sfxType: 'tick',
    anchor: '三击各峰值帧',
    durationHint: '30-60ms/声 ×3',
    peakOffsetHint: '各 0~+20ms 于三击峰值帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'tick triple tap percussion bongo',
    note: '三声音量递进（第三声提到 -14dB 最重），音高可递升；一镜只配一组',
  },
  {
    prefix: 'cho-accel',
    sfxType: 'riser',
    anchor: '级联全程（首元素起动→末元素落定）',
    durationHint: '600-1000ms（≈级联总窗）',
    peakOffsetHint: 'riser 峰值对齐末元素落定帧',
    energy: 2,
    gainDb: -14,
    searchKeywords: 'riser accelerating build up sweep',
    note: 'accelerando 配渐强 riser 托推进感；末元素落定帧可补一声 -14dB tick 作重音，绝不逐条配',
  },
  {
    prefix: 'cho-ritard',
    sfxType: 'whoosh',
    anchor: '首元素起动帧',
    durationHint: '300-500ms',
    peakOffsetHint: 'peak 对齐首元素落定；文件头提前约 120ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh decay slow down settle',
    note: '渐慢只配一声软 whoosh 给首元素，后续渐疏的落位交给 BGM 渐弱；末元素之后是留白不配声',
  },
  {
    prefix: 'cho-sync',
    sfxType: 'whoosh',
    anchor: '主体落定帧（正拍）',
    durationHint: '200-350ms',
    peakOffsetHint: 'peak 对齐主体落定帧；文件头提前约 100ms',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'soft whoosh pop playful bounce',
    note: '正拍主体配一声；辅助的错后半拍可补一声更轻的 -22dB pop 作反拍应答，绝不再多',
  },
  {
    prefix: 'trn-rest',
    sfxType: 'custom',
    anchor: '',
    durationHint: '',
    peakOffsetHint: '',
    energy: 0,
    gainDb: -40,
    searchKeywords: '',
    note: '休止符的价值在安静：静止段与切换帧都不配声；BGM 保持连续（休止在画面不在音轨），与間拍的 BGM 收薄区分',
  },
  {
    prefix: 'txt-beat',
    sfxType: 'tick',
    anchor: '小节头词的落定帧',
    durationHint: '30-60ms/声',
    peakOffsetHint: '0~+20ms 于拍点帧',
    energy: 1,
    gainDb: -20,
    searchKeywords: 'soft tick beat metronome tap',
    note: '绝不逐词配声（琐碎）：只给每 4 词的小节头与句尾词配，或完全交给 BGM 拍点承担',
  },
  {
    prefix: 'dat-tempo',
    sfxType: 'tick',
    anchor: '每步跳变帧',
    durationHint: 'tick 循环=步进全程；末步 ding 150ms',
    peakOffsetHint: '各步 0~+20ms 于跳变帧；末步 ding 0~+30ms 于落定帧',
    energy: 1,
    gainDb: -18,
    searchKeywords: 'metronome tick clock counter ding',
    note: '节拍器语义豁免逐次配声禁令——tick 本身就是内容；末步 ding 提到 -12dB 作重音',
  },
]
