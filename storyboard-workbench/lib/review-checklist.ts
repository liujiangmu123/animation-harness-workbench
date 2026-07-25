// 素材验收清单与驳回模板库(纯常量+纯函数,无 IO)。
// 依据 docs/research/2026-07-20-AI伪影与事实核查调研.md §3(20 条三层清单)/§4(正向化驳回模板)。
// 驳回原因经 task-store → gpt-image 逐字拼到提示词尾部「修正要求:...」,对自回归模型
// 写「应为 Y」远比「不要 X」有效(报告 2.13),因此模板一律为:指出问题+正向要求+保留项。

export type ReviewLayer = 'artifact' | 'fact' | 'compliance'
export type ReviewPriority = 'P0' | 'P1' | 'P2'

export type ReviewChecklistItem = {
  id: string
  layer: ReviewLayer
  label: string
  /** 看哪里/怎么查(验收 UI 以 title 提示展示) */
  hint: string
  /** P0=必检(未过不得通过)、P1=重点、P2=抽查 */
  priority: ReviewPriority
}

export type RejectionTemplate = {
  id: string
  /** 关联的清单条目 id(驳回面板按该条目所属层分组) */
  checklistId?: string
  label: string
  /** 正向重做指令,会逐字进入下一次生成任务的提示词 */
  text: string
}

export const REVIEW_LAYER_LABELS: Record<ReviewLayer, string> = {
  artifact: 'A · 通用伪影',
  fact: 'B · 科学事实',
  compliance: 'C · 合规',
}

/** 三层验收清单:A 通用伪影 / B 科学事实 / C 合规(报告 §3,放大统一 150–200%,先整体后分区) */
export const REVIEW_CHECKLIST: ReviewChecklistItem[] = [
  // ---- A 层 · 通用伪影 ----
  {
    id: 'A1',
    layer: 'artifact',
    label: '手部与持物交界',
    hint: '放大 150–200% 数手指、看关节朝向;重点看手与所握物体的交界:手指是否穿过物体、物体是否悬空无抓握、握持处阴影是否与主光一致。',
    priority: 'P1',
  },
  {
    id: 'A2',
    layer: 'artifact',
    label: '画内文字逐字读(无乱码)',
    hint: '逐字读公式/标签/坐标刻度/化学式/界面文字,确认是真词且拼写正确;小字、曲面斜角字、中文尤其易错——图看着对不代表字对。',
    priority: 'P0',
  },
  {
    id: 'A3',
    layer: 'artifact',
    label: '关键文字应走渲染层',
    hint: '承载信息的关键文字应由字幕/图层后期叠加而非模型生成;画面内生成文字仅作装饰时才放行。',
    priority: 'P1',
  },
  {
    id: 'A4',
    layer: 'artifact',
    label: '光影方向一致',
    hint: '检查所有投影是否指向同一(或可解释的)光源,阴影长度与浓淡是否一致;顶光/侧光是否符合风格设定。',
    priority: 'P1',
  },
  {
    id: 'A5',
    layer: 'artifact',
    label: '反射与倒影对应',
    hint: '镜面/水面/玻璃/眼镜里的倒影是否与主体形状、颜色、位置对应;反射是最不可靠项,要退后整体看。',
    priority: 'P1',
  },
  {
    id: 'A6',
    layer: 'artifact',
    label: '透视与结构稳定',
    hint: '直线是否在该收敛处收敛、灭点是否自洽;建筑/网格等结构有无扭曲、累积错位、"站不住"。',
    priority: 'P1',
  },
  {
    id: 'A7',
    layer: 'artifact',
    label: '重复图案自然度',
    hint: '人群、砖墙、栏杆、鳞片等重复结构有无非自然的完美复制或拼贴断裂。',
    priority: 'P2',
  },
  {
    id: 'A8',
    layer: 'artifact',
    label: '边缘融化与背景完整',
    hint: '背景是否"融化"、远处物体是否半成形;主体边缘、发丝与繁忙背景交界是否粘连、光晕、断丝。',
    priority: 'P2',
  },
  {
    id: 'A9',
    layer: 'artifact',
    label: '构图未被拉回居中对称',
    hint: '若分镜要求单焦点/负空间/非居中,检查是否回弹到"居中+对称+满构图"的 AI 默认模板;人脸是否假性完美对称(构图强迫对称)。',
    priority: 'P1',
  },
  {
    id: 'A10',
    layer: 'artifact',
    label: '纹理质感真实',
    hint: '皮肤/毛发/织物/岩石等本应有质感的表面是否显得糊、蜡、塑料油光(过度平滑),或均匀表面出现人工噪声。',
    priority: 'P2',
  },
  // ---- B 层 · 科学事实 ----
  {
    id: 'B1',
    layer: 'fact',
    label: '结构正确、无幻觉部件',
    hint: '解剖/分子/器官层次/机械构造是否符合已知事实;有无规格外凭空多出的部件(幻觉实体)。',
    priority: 'P0',
  },
  {
    id: 'B2',
    layer: 'fact',
    label: '数量准确、逐个点数',
    hint: '凡要求确切数目(8 大行星、4 心腔、6 碳原子)逐个点数与规格核对;模型不会数数,数目越大越要数。',
    priority: 'P0',
  },
  {
    id: 'B3',
    layer: 'fact',
    label: '比例与尺度合理',
    hint: '主体间相对大小、与参考物/人体的尺度关系是否符合事实(天体大小与轨道、器件尺寸),无失真放大缩小。',
    priority: 'P0',
  },
  {
    id: 'B4',
    layer: 'fact',
    label: '关系与方向正确',
    hint: '箭头方向、流程先后、激活/抑制、因果与层级是否正确;谨防关系反转(抑制画成激活、箭头画反)。',
    priority: 'P0',
  },
  {
    id: 'B5',
    layer: 'fact',
    label: '标注与单位准确',
    hint: '名称/术语/单位/拉丁名是否真实且拼写正确,无乱码、无幻觉命名、无非预期字符。',
    priority: 'P0',
  },
  {
    id: 'B6',
    layer: 'fact',
    label: '图表与学科约定(零基线)',
    hint: '柱状图数值轴是否从零基线开始、坐标刻度是否均匀、图例与数据对应;遵守学科视觉语法(细胞膜双层、电路符号、力矢量与坐标系)。',
    priority: 'P1',
  },
  {
    id: 'B7',
    layer: 'fact',
    label: '与信源一致',
    hint: '画面承载的事实主张与该镜头 science.sources 记录一致;factCheck 非"已核实"时,画面不得以确凿实拍的视觉语气呈现。',
    priority: 'P1',
  },
  // ---- C 层 · 合规 ----
  {
    id: 'C1',
    layer: 'compliance',
    label: 'AI 披露需要性判断',
    hint: '发布中国境内平台需显式(片头/角标 ≥2 秒或图片显著位)+隐式(元数据)双标识;YouTube 照片级真实内容需申报 AI use,风格化插画通常豁免。',
    priority: 'P0',
  },
  {
    id: 'C2',
    layer: 'compliance',
    label: '无真实人物冒充',
    hint: '不得出现真实人物的高仿形象、让真人"说没说过的话"或伪造真实事件场景;涉及真实人物需授权并显著标注。',
    priority: 'P0',
  },
  {
    id: 'C3',
    layer: 'compliance',
    label: '示意不伪装实拍',
    hint: 'AI 示意/想象图不得伪装成真实照片或真实观测;必要时在画面或字幕注明"AI 示意图,非真实照片"。',
    priority: 'P1',
  },
]

/**
 * 正向化驳回模板库(报告 §4):每条 = 指出问题 + 正向重做要求 + 保留项(防漂移)。
 * 模板刻意不含占位符——镜头特有信息(位置/正确文本/目标数量)由"自定义补充"输入。
 */
export const REJECTION_TEMPLATES: RejectionTemplate[] = [
  {
    id: 'hands',
    checklistId: 'A1',
    label: '手部结构错误',
    text: '手部结构错误:手指数目或关节不自然。重画时人物双手各五指,拇指与四指相对,手指清晰分开、无穿模,手与所握物体有明确接触与合理抓握;保持人物姿态、构图与配色不变。',
  },
  {
    id: 'garbled-text',
    checklistId: 'A2',
    label: '画内文字乱码',
    text: '画面内文字为乱码或拼写错误。重画时该处显示准确、清晰、完整的正确文字(正确文本见补充说明),字形笔画完整、无多余字符,画面其余区域不新增任何文字;保持版式、配色与主体不变。',
  },
  {
    id: 'text-to-render',
    checklistId: 'A3',
    label: '文字改走渲染层',
    text: '该镜头的说明文字应由后期字幕叠加,不由画面生成。重画时移除画面内的说明文字,在原文字位置留出干净的空白区域以便后期叠字;保留画面其余元素与构图不变。',
  },
  {
    id: 'lighting',
    checklistId: 'A4',
    label: '光影方向矛盾',
    text: '主体与背景的阴影朝向不一致。重画时全画面统一为单一方向的柔和光源,所有投影朝同一方向、阴影浓淡一致;保持主体、色板与构图不变。',
  },
  {
    id: 'reflection',
    checklistId: 'A5',
    label: '倒影错误',
    text: '镜面或水面中的倒影与主体不对应。重画时倒影严格镜像主体的形状、颜色与朝向,并与主体在同一竖直轴上对齐;保持场景与光线不变。',
  },
  {
    id: 'perspective',
    checklistId: 'A6',
    label: '透视崩坏',
    text: '画面透视线不收敛、结构扭曲。重画时使用稳定的单点或两点透视,直线笔直、灭点自洽、结构可站立;保持题材与配色不变。',
  },
  {
    id: 'composition',
    checklistId: 'A9',
    label: '构图回弹居中',
    text: '主体回到画面正中,未体现单焦点与负空间设定。重画时将主体置于三分线上,留出明确的负空间,避免对称满构图;保持主体外观、配色与风格不变。',
  },
  {
    id: 'texture',
    checklistId: 'A10',
    label: '纹理塑料感',
    text: '表面呈塑料光泽、过度平滑。重画时表面为哑光质感,带自然的微观纹理与真实材质细节,无美颜式平滑、无高光油亮;保持主体、构图与光线不变。',
  },
  {
    id: 'structure',
    checklistId: 'B1',
    label: '结构不符事实',
    text: '画面结构不符合科学事实。重画时严格按正确结构绘制(正确结构见补充说明),不添加规格之外的任何部件;保持风格、配色与视角不变。',
  },
  {
    id: 'count',
    checklistId: 'B2',
    label: '数量不符',
    text: '画面对象数量与要求不符。重画时画面恰好呈现要求的数量(目标数量见补充说明),逐一分明可数、等距排列,每个对象的关键特征一致;保持配色与背景不变。',
  },
  {
    id: 'scale',
    checklistId: 'B3',
    label: '比例尺度失真',
    text: '对象间相对大小不符合事实。重画时以画面中的常见参照物为尺度锚,按真实比例呈现各对象的相对大小,不改变各自的形状特征,用 50mm 视平线机位稳定透视;保持构图与配色不变。',
  },
  {
    id: 'relation',
    checklistId: 'B4',
    label: '关系方向反转',
    text: '图中关系方向违反事实。重画时按正确方向绘制箭头与流程(正确关系见补充说明),遵循该学科的标准画法;保持画面其余部分不变。',
  },
  {
    id: 'label',
    checklistId: 'B5',
    label: '标注术语错误',
    text: '标注术语或单位错误。重画时使用准确的术语与单位拼写(正确写法见补充说明),字形清晰完整;保留画面其余部分不变。',
  },
  {
    id: 'chart',
    checklistId: 'B6',
    label: '图表违反约定',
    text: '图表画法违反约定:数值轴未从零开始或刻度不均。重画时柱状图基线从零开始,坐标刻度均匀,图例与数据一一对应;保持配色与整体版式不变。',
  },
  {
    id: 'realism-disclosure',
    checklistId: 'C3',
    label: '示意伪装实拍',
    text: '画面呈照片级真实感,易被误认为真实拍摄。重画时改为清晰的示意/图解风格,弱化照片质感,并在画面角落留出叠加"AI 示意图"标注的空间;保留信息结构与配色不变。',
  },
]

/** 驳回原因总长上限(字符):驳回文本会逐字进提示词,过长会稀释注意力 */
export const REJECTION_NOTE_MAX_CHARS = 500

/**
 * 拼装最终驳回原因:选中模板 text 换行连接,自定义补充殿后。
 * 超过 500 字时截断:优先完整保留自定义补充,模板从尾部整条裁掉;
 * 连第一条模板都放不下时对其硬截断给自定义让位。
 */
export function buildRejectionNote(selectedTemplateIds: string[], customNote = ''): string {
  const textById = new Map(REJECTION_TEMPLATES.map((template) => [template.id, template.text] as const))
  const templateTexts = [...new Set(selectedTemplateIds)]
    .map((id) => textById.get(id) ?? '')
    .filter(Boolean)
  const custom = customNote.trim()
  const assemble = (texts: string[]) => [...texts, ...(custom ? [custom] : [])].join('\n')
  const full = assemble(templateTexts)
  if (full.length <= REJECTION_NOTE_MAX_CHARS) return full
  if (custom.length >= REJECTION_NOTE_MAX_CHARS) return custom.slice(0, REJECTION_NOTE_MAX_CHARS)
  const kept: string[] = []
  for (const text of templateTexts) {
    if (assemble([...kept, text]).length > REJECTION_NOTE_MAX_CHARS) break
    kept.push(text)
  }
  if (kept.length === 0 && templateTexts.length > 0) {
    const budget = REJECTION_NOTE_MAX_CHARS - (custom ? custom.length + 1 : 0)
    return assemble([templateTexts[0].slice(0, Math.max(0, budget))])
  }
  return assemble(kept)
}

/**
 * 清单勾选进度:done/total 为整体进度,p0Done 表示全部 P0 条目均已勾过。
 * P0 未全过时,验收 UI 应拦截"通过"(可经"跳过清单直接通过"确认后放行)。
 */
export function checklistProgress(checked: Record<string, boolean>): { p0Done: boolean; total: number; done: number } {
  const total = REVIEW_CHECKLIST.length
  const done = REVIEW_CHECKLIST.filter((item) => checked[item.id]).length
  const p0Done = REVIEW_CHECKLIST.filter((item) => item.priority === 'P0').every((item) => Boolean(checked[item.id]))
  return { p0Done, total, done }
}
