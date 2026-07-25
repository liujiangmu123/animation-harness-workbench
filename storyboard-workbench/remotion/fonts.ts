/**
 * 渲染端字体疆域:把风格库的「描述性字体字段」翻译成浏览器可用的 font-family 栈。
 *
 * ## 背景(渲染器疆域审计发现)
 * 349 个风格种子的 fonts.display/body 是给人和图像模型读的描述文本,如
 * 「思源黑体 Heavy(预告片式重磅大字)/ Archivo Black」——旧实现把整串带注释的
 * 文本原样包引号塞进 font-family,这不是任何已安装字体的名字,浏览器全部跳过,
 * 349 个风格的字体意图 100% 失效,一律落到兜底栈(Windows 渲染环境 = 微软雅黑),
 * 衬线风格(思源宋体系 100+)也被渲染成黑体。
 *
 * ## 本模块的做法(纯函数,无 IO)
 * 1. 剥掉全/半角括号注释、按 / 、,分隔取候选名、剥字重后缀(Heavy/Bold/W4 等,
 *    font-family 不含字重,字重由 fontWeight 决定);
 * 2. 已知中文开源字体名扩展「别名链」:思源黑体 ↔ Source Han Sans SC ↔ Noto Sans SC
 *    (同一字体的三种发行名,任装其一即命中);
 * 3. 按描述词是否含衬线特征(宋体/明朝/Serif/衬线)选择 CJK 兜底链:
 *    sans → Noto Sans SC → 微软雅黑;serif → Noto Serif SC → 宋体(SimSun,Windows 必装),
 *    保证衬线风格在未安装思源宋体的渲染机上至少落在系统宋体而非黑体。
 *
 * ## 疆域约束(为什么不在这里 loadFont)
 * Remotion 渲染是无缓存的 headless Chrome,实际可用字体 = 渲染机系统字体
 * (worker 固定用本机 Chrome)。要做到跨机器像素一致,正解是 @remotion/fonts 的
 * loadFont(staticFile('fonts/*.woff2'))——但仓库 public/ 目前没有任何字体文件,
 * 对不存在的文件调用 loadFont 会让 delayRender 超时炸渲染,故本模块只做纯函数清洗,
 * loadFont 基建列在审计报告的实现计划里(字体文件就位后接入)。
 */

/** 基础 CJK sans 兜底(与 theme.FONT_STACK 同串,保持旧渲染逐字节一致) */
export const SANS_FALLBACK: readonly string[] = ['Noto Sans SC', 'Microsoft YaHei']
export const SANS_GENERIC = 'sans-serif'

/** 衬线兜底:SimSun(宋体)随 Windows 必装,是衬线风格在裸渲染机上的最后防线 */
export const SERIF_FALLBACK: readonly string[] = ['Noto Serif SC', 'Source Han Serif SC', 'SimSun', '宋体']
export const SERIF_GENERIC = 'serif'

/**
 * 中文开源字体的发行名别名表:描述名 → 同一字体的其它注册名。
 * 思源黑体/宋体各有 Adobe(Source Han)与 Google(Noto CJK)两个发行名,
 * 系统装的是哪个名不可预知,别名链让任装其一都能命中。
 */
const FAMILY_ALIASES: Record<string, string[]> = {
  思源黑体: ['Source Han Sans SC', 'Noto Sans SC'],
  思源宋体: ['Source Han Serif SC', 'Noto Serif SC'],
  思源柔黑: ['Gen Jyuu Gothic'],
  思源圆体: ['Gen Sen Rounded'],
  微软雅黑: ['Microsoft YaHei'],
  宋体: ['SimSun'],
  黑体: ['SimHei'],
  楷体: ['KaiTi'],
  仿宋: ['FangSong'],
}

/** 字重/样式后缀词:出现在家族名尾部时剥除(font-family 不含字重语义) */
const WEIGHT_SUFFIX_RE =
  /\s+(Thin|Extra\s?Light|Ultra\s?Light|Light|Regular|Normal|Text|Medium|Demi\s?Bold|Semi\s?Bold|Bold|Extra\s?Bold|Heavy|Black|W\d+)$/i

/** 衬线特征词:宋体/明朝体系与显式 Serif;先剥掉 sans-serif 防止误命中 */
const SERIF_HINT_RE = /宋体|宋|明朝|明體|衬线|Serif|Songti|Mincho|Fraunces|Playfair|Garamond|Baskerville/i

/**
 * 从库描述文本提取候选字体家族名(纯函数):
 * 剥全/半角括号注释 → 按 / 、,分隔 → 逐段 trim + 剥引号 + 循环剥字重后缀 → 去重。
 * 空白/纯注释输入返回空数组。
 */
export function fontFamiliesOf(descriptor: string): string[] {
  if (typeof descriptor !== 'string') return []
  const stripped = descriptor.replace(/（[^）]*）/g, ' ').replace(/\([^)]*\)/g, ' ')
  const families: string[] = []
  for (const part of stripped.split(/[/、,]/)) {
    let name = part.trim().replace(/^["']|["']$/g, '').trim()
    if (!name) continue
    let prev = ''
    while (prev !== name) {
      prev = name
      name = name.replace(WEIGHT_SUFFIX_RE, '').trim()
    }
    if (name && !families.includes(name)) families.push(name)
  }
  return families
}

/** 描述文本是否指向衬线体(纯函数):剥掉 sans-serif 后再查衬线特征词 */
export function isSerifDescriptor(descriptor: string): boolean {
  if (typeof descriptor !== 'string') return false
  return SERIF_HINT_RE.test(descriptor.replace(/sans[- ]?serif/gi, ''))
}

/** 家族名 → 别名链展开(原名在前、别名随后;未知名原样保留) */
export function expandFamilyAliases(families: string[]): string[] {
  const expanded: string[] = []
  for (const family of families) {
    if (!expanded.includes(family)) expanded.push(family)
    for (const alias of FAMILY_ALIASES[family] ?? []) {
      if (!expanded.includes(alias)) expanded.push(alias)
    }
  }
  return expanded
}

/** 家族名转合法 CSS(带引号防空格/中文名;泛型族 sans-serif/serif 不加引号) */
function quoteFamily(family: string): string {
  return `"${family.replace(/"/g, '')}"`
}

/**
 * 库字体描述 → 完整 font-family 栈(纯函数):
 * 清洗后的候选名 + 别名链 + 按衬线特征选择的 CJK 兜底链 + 泛型族。
 * 空描述返回纯兜底 sans 栈(与旧 FONT_STACK 逐字节一致,旧 props 渲染不变)。
 */
export function fontStackOf(descriptor?: string): string {
  const text = (descriptor ?? '').trim()
  const serif = isSerifDescriptor(text)
  const fallback = serif ? SERIF_FALLBACK : SANS_FALLBACK
  const generic = serif ? SERIF_GENERIC : SANS_GENERIC
  const families = expandFamilyAliases(fontFamiliesOf(text))
  const ordered: string[] = []
  for (const family of [...families, ...fallback]) {
    if (!ordered.includes(family)) ordered.push(family)
  }
  return [...ordered.map(quoteFamily), generic].join(',')
}
