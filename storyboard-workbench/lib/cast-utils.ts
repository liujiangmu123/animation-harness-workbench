// 角色 cast 纯函数模块:被 lib/character-store(服务端)、worker/executors/gpt-image(Worker)
// 与客户端组件共用。禁止引入 node:fs 等运行时依赖,保证任何一端都能安全导入。

export const CHARACTER_ROLES = ['host', 'guest', 'mascot', 'figure'] as const

export type CharacterRole = (typeof CHARACTER_ROLES)[number]

export const CHARACTER_ROLE_LABEL: Record<CharacterRole, string> = {
  host: '讲解员',
  guest: '嘉宾',
  mascot: '吉祥物',
  figure: '人物形象',
}

/** 单镜头最多携带的角色数,防止提示词被 cast 段淹没 */
export const MAX_CAST_PER_SHOT = 4

/** 单角色最多携带的定妆参考图数(多角度定妆照:正面/侧面/全身等) */
export const MAX_CHARACTER_REF_IMAGES = 4

type RefImageCarrier = { refAssetId?: string; refAssetIds?: string[] }

/**
 * 纯函数:角色参考图的合并去重视图——新数组 refAssetIds 保序在前,
 * 旧单值 refAssetId 并入尾部;空白剔除、保序去重。
 * 旧数据(只有 refAssetId)与新数据(数组)都经此函数取图,读取端不必区分新旧形状。
 */
export function resolveRefAssetIds(character: RefImageCarrier): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  for (const raw of [...(character.refAssetIds ?? []), character.refAssetId ?? '']) {
    const id = raw.trim()
    if (!id || seen.has(id)) continue
    seen.add(id)
    result.push(id)
  }
  return result
}

type CastReferenceMember = { name: string } & RefImageCarrier

/**
 * 纯函数:cast 的定妆参考图提示语,如
 * `角色「小科」有 2 张定妆参考图,生成时保持外观一致`,多成员以分号连接。
 * 计数按合并视图并以 MAX_CHARACTER_REF_IMAGES 封顶(与实际会随请求发送的张数一致)。
 * 供未来执行器把参考图随请求发送时拼进提示词;本轮尚无执行器消费。
 * 全员无参考图时返回空串。
 */
export function castReferenceNote(cast: CastReferenceMember[]): string {
  const parts: string[] = []
  for (const member of cast) {
    const name = member.name.trim()
    const count = Math.min(resolveRefAssetIds(member).length, MAX_CHARACTER_REF_IMAGES)
    if (!name || count === 0) continue
    parts.push(`角色「${name}」有 ${count} 张定妆参考图,生成时保持外观一致`)
  }
  return parts.join(';')
}

type ShotLike = { rollType: string; visualPrompt: string; scriptText: string }

type CastCandidate = { name: string; role: string; aliases: string[]; alwaysInclude: boolean }

type CastPromptMember = { name: string; role: string; appearance: string; wardrobe: string; traits: string[] }

/**
 * 纯函数:计算一个镜头应携带哪些角色。
 * 命中规则:名字或任一别名出现在 visualPrompt/scriptText 中(includes),
 * 或 alwaysInclude 开启且镜头为 a-roll。host 排最前(稳定排序),最多 MAX_CAST_PER_SHOT 个。
 */
export function matchCastForShot<T extends CastCandidate>(shot: ShotLike, characters: T[]): T[] {
  const matched = characters.filter((character) => {
    if (character.alwaysInclude && shot.rollType === 'a-roll') return true
    return [character.name, ...character.aliases]
      .map((needle) => needle.trim())
      .filter(Boolean)
      .some((needle) => shot.visualPrompt.includes(needle) || shot.scriptText.includes(needle))
  })
  return matched
    .sort((a, b) => (a.role === 'host' ? 0 : 1) - (b.role === 'host' ? 0 : 1))
    .slice(0, MAX_CAST_PER_SHOT)
}

/**
 * 纯函数:把 cast 成员转成中文提示词行,如
 * `角色外观锁定——小科(讲解员):35 岁女性…;服装:白大褂;特征:蓝色圆框眼镜 / 短黑发`。
 * 空数组返回 []。
 */
export function castToPromptLines(cast: CastPromptMember[]): string[] {
  const lines: string[] = []
  for (const member of cast) {
    const name = member.name.trim()
    if (!name) continue
    const roleLabel = (CHARACTER_ROLE_LABEL as Record<string, string>)[member.role] ?? member.role.trim()
    const head = roleLabel ? `${name}(${roleLabel})` : name
    const segments: string[] = []
    if (member.appearance.trim()) segments.push(member.appearance.trim())
    if (member.wardrobe.trim()) segments.push(`服装:${member.wardrobe.trim()}`)
    const traits = member.traits.map((trait) => trait.trim()).filter(Boolean)
    if (traits.length > 0) segments.push(`特征:${traits.join(' / ')}`)
    lines.push(segments.length > 0 ? `角色外观锁定——${head}:${segments.join(';')}` : `角色外观锁定——${head}`)
  }
  return lines
}
