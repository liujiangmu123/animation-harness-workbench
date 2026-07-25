'use client'

import { useEffect, useMemo, useState } from 'react'
import { Pencil, Plus, Trash2, Users, X } from 'lucide-react'
import type { Project } from '@/lib/contracts'
import type { ProjectCharacter } from '@/lib/character-store'
import {
  CHARACTER_ROLES,
  CHARACTER_ROLE_LABEL,
  MAX_CHARACTER_REF_IMAGES,
  resolveRefAssetIds,
  type CharacterRole,
} from '@/lib/cast-utils'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/characters.css'

type FormState = {
  id?: string
  name: string
  role: CharacterRole
  aliasesText: string
  appearance: string
  wardrobe: string
  traitsText: string
  refAssetIds: string[]
  refNotes: Record<string, string>
  alwaysInclude: boolean
}

const EMPTY_FORM: FormState = {
  name: '',
  role: 'host',
  aliasesText: '',
  appearance: '',
  wardrobe: '',
  traitsText: '',
  refAssetIds: [],
  refNotes: {},
  alwaysInclude: false,
}

function splitList(text: string): string[] {
  return text.split(/[,，]/).map((item) => item.trim()).filter(Boolean)
}

export function CharactersDialog({ project, open, onClose }: { project: Project; open: boolean; onClose: () => void }) {
  const [characters, setCharacters] = useState<ProjectCharacter[] | null>(null)
  const [form, setForm] = useState<FormState | null>(null)
  const [saving, setSaving] = useState(false)

  async function refresh() {
    const response = await fetch(`/api/projects/${project.id}/characters`)
    const body = await response.json()
    if (!response.ok) throw new Error(body.error?.message || '加载角色失败')
    setCharacters(body.data)
  }

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setCharacters(null)
    setForm(null)
    fetch(`/api/projects/${project.id}/characters`)
      .then(async (response) => {
        const body = await response.json()
        if (!response.ok) throw new Error(body.error?.message || '加载角色失败')
        if (!cancelled) setCharacters(body.data)
      })
      .catch((caught) => {
        if (!cancelled) window.alert(caught instanceof Error ? caught.message : '加载角色失败')
      })
    return () => { cancelled = true }
  }, [open, project.id])

  const imageAssets = useMemo(
    () =>
      project.shots.flatMap((shot) =>
        shot.assetVersions
          .filter((version) => version.kind === 'image')
          .map((version) => ({ id: version.id, label: `镜头 ${shot.sequence} · ${version.fileName}` })),
      ),
    [project],
  )

  // 与 lib/cast-utils 的 matchCastForShot 同一命中规则(名字或别名 includes);
  // 这里是"角色→镜头"的反向投影,用于展示提及 chips,就地计算避免遍历每镜头调用
  const mentionMap = useMemo(() => {
    const map = new Map<string, number[]>()
    for (const character of characters ?? []) {
      const needles = [character.name, ...character.aliases].map((item) => item.trim()).filter(Boolean)
      map.set(
        character.id,
        project.shots
          .filter((shot) => needles.some((needle) => shot.visualPrompt.includes(needle) || shot.scriptText.includes(needle)))
          .map((shot) => shot.sequence),
      )
    }
    return map
  }, [characters, project])

  function findImageAsset(assetId?: string) {
    if (!assetId) return undefined
    for (const shot of project.shots) {
      const asset = shot.assetVersions.find((version) => version.id === assetId && version.kind === 'image')
      if (asset) return asset
    }
    return undefined
  }

  async function save() {
    if (!form || saving) return
    setSaving(true)
    try {
      // 只提交已选参考图的非空备注(服务端同样会按合并视图裁剪)
      const refNotes: Record<string, string> = {}
      for (const assetId of form.refAssetIds) {
        const note = (form.refNotes[assetId] ?? '').trim()
        if (note) refNotes[assetId] = note
      }
      const response = await fetch(`/api/projects/${project.id}/characters`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: form.id,
          name: form.name.trim(),
          role: form.role,
          aliases: splitList(form.aliasesText),
          appearance: form.appearance,
          wardrobe: form.wardrobe,
          traits: splitList(form.traitsText),
          refAssetIds: form.refAssetIds,
          refNotes,
          alwaysInclude: form.alwaysInclude,
        }),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.error?.message || '保存角色失败')
      setForm(null)
      await refresh()
    } catch (caught) {
      window.alert(caught instanceof Error ? caught.message : '保存角色失败')
    } finally {
      setSaving(false)
    }
  }

  async function remove(character: ProjectCharacter) {
    if (!window.confirm(`确定删除角色「${character.name}」?删除后将同步从 DESIGN.md 外观锁定表移除,后续任务不再注入该角色。`)) return
    try {
      const response = await fetch(
        `/api/projects/${project.id}/characters?characterId=${encodeURIComponent(character.id)}`,
        { method: 'DELETE' },
      )
      const body = await response.json()
      if (!response.ok) throw new Error(body.error?.message || '删除角色失败')
      if (form?.id === character.id) setForm(null)
      await refresh()
    } catch (caught) {
      window.alert(caught instanceof Error ? caught.message : '删除角色失败')
    }
  }

  function startEdit(character: ProjectCharacter) {
    setForm({
      id: character.id,
      name: character.name,
      role: character.role,
      aliasesText: character.aliases.join(', '),
      appearance: character.appearance,
      wardrobe: character.wardrobe,
      traitsText: character.traits.join(', '),
      // 合并视图初始化:旧单值 refAssetId 自动并入数组,保存后即完成数据升级
      refAssetIds: resolveRefAssetIds(character).slice(0, MAX_CHARACTER_REF_IMAGES),
      refNotes: { ...character.refNotes },
      alwaysInclude: character.alwaysInclude,
    })
  }

  function toggleRef(assetId: string) {
    if (!form) return
    if (form.refAssetIds.includes(assetId)) {
      const nextNotes = { ...form.refNotes }
      delete nextNotes[assetId]
      setForm({ ...form, refAssetIds: form.refAssetIds.filter((id) => id !== assetId), refNotes: nextNotes })
      return
    }
    if (form.refAssetIds.length >= MAX_CHARACTER_REF_IMAGES) return
    setForm({ ...form, refAssetIds: [...form.refAssetIds, assetId] })
  }

  function renderForm() {
    if (!form) return null
    return (
      <div className="characters-form">
        <div className="characters-form-grid characters-form-grid-head">
          <label>
            名称(不可重名)
            <input
              value={form.name}
              maxLength={40}
              placeholder="讲解员小科"
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            角色定位
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as CharacterRole })}>
              {CHARACTER_ROLES.map((role) => (
                <option key={role} value={role}>{CHARACTER_ROLE_LABEL[role]}</option>
              ))}
            </select>
          </label>
          <label>
            别名(逗号分隔,用于镜头提及匹配)
            <input
              value={form.aliasesText}
              placeholder="小科, 科科"
              onChange={(event) => setForm({ ...form, aliasesText: event.target.value })}
            />
          </label>
        </div>
        <label>
          外观锁定描述
          <textarea
            rows={3}
            maxLength={2000}
            value={form.appearance}
            placeholder="35 岁女性讲解员,齐肩黑发,蓝色圆框眼镜,亲和微笑,半写实插画风"
            onChange={(event) => setForm({ ...form, appearance: event.target.value })}
          />
        </label>
        <div className="characters-form-grid">
          <label>
            服装锁定
            <input
              value={form.wardrobe}
              maxLength={500}
              placeholder="白大褂,内搭浅蓝衬衫,胸前挂工作证"
              onChange={(event) => setForm({ ...form, wardrobe: event.target.value })}
            />
          </label>
          <label>
            关键特征(逗号分隔)
            <input
              value={form.traitsText}
              placeholder="蓝色圆框眼镜, 白大褂, 短黑发"
              onChange={(event) => setForm({ ...form, traitsText: event.target.value })}
            />
          </label>
        </div>
        <div className="characters-refs">
          <div className="characters-refs-head">
            <span>定妆参考图(可留空,{form.refAssetIds.length}/{MAX_CHARACTER_REF_IMAGES})</span>
            {form.refAssetIds.length >= MAX_CHARACTER_REF_IMAGES && (
              <span className="characters-refs-limit">已达上限 {MAX_CHARACTER_REF_IMAGES} 张,删除后才能再选</span>
            )}
          </div>
          {form.refAssetIds.length > 0 && (
            <div className="characters-ref-selected">
              {form.refAssetIds.map((assetId) => {
                const asset = imageAssets.find((item) => item.id === assetId)
                return (
                  <div key={assetId} className="characters-ref-card">
                    <img src={`/api/projects/${project.id}/assets/${assetId}`} alt={asset?.label ?? '参考图'} />
                    <div className="characters-ref-card-main">
                      <span className="characters-ref-card-label">{asset?.label ?? '素材已不在项目中'}</span>
                      <input
                        value={form.refNotes[assetId] ?? ''}
                        placeholder="角度备注,如:正面 / 侧面 / 全身"
                        onChange={(event) => setForm({ ...form, refNotes: { ...form.refNotes, [assetId]: event.target.value } })}
                      />
                    </div>
                    <button className="icon-button" aria-label="移除该参考图" onClick={() => toggleRef(assetId)}><X size={13} /></button>
                  </div>
                )
              })}
            </div>
          )}
          {imageAssets.length === 0 ? (
            <p className="characters-ref-empty">项目还没有图片素材,生成或上传素材后即可选作多角度定妆参考。</p>
          ) : (
            <ul className="characters-ref-options">
              {imageAssets.map((asset) => {
                const checked = form.refAssetIds.includes(asset.id)
                const disabled = !checked && form.refAssetIds.length >= MAX_CHARACTER_REF_IMAGES
                return (
                  <li key={asset.id}>
                    <label className={`characters-ref-option${disabled ? ' characters-ref-option-disabled' : ''}`}>
                      <input type="checkbox" checked={checked} disabled={disabled} onChange={() => toggleRef(asset.id)} />
                      {asset.label}
                    </label>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        <div className="characters-form-grid">
          <label className="characters-form-check">
            <input
              type="checkbox"
              checked={form.alwaysInclude}
              onChange={(event) => setForm({ ...form, alwaysInclude: event.target.checked })}
            />
            每个 A-Roll 镜头自动携带
          </label>
        </div>
        <div className="characters-form-actions">
          <Button variant="ghost" onClick={() => setForm(null)} disabled={saving}>取消</Button>
          <Button variant="primary" onClick={save} disabled={saving || !form.name.trim()}>
            {saving ? '保存中…' : form.id ? '保存修改' : '创建角色'}
          </Button>
        </div>
      </div>
    )
  }

  function renderItem(character: ProjectCharacter) {
    // 合并视图取图:旧单值与新数组统一走 resolveRefAssetIds,只显示仍在项目里的图片素材
    const refThumbs = resolveRefAssetIds(character)
      .slice(0, MAX_CHARACTER_REF_IMAGES)
      .map((assetId) => findImageAsset(assetId))
      .filter((asset): asset is NonNullable<typeof asset> => Boolean(asset))
    const sequences = mentionMap.get(character.id) ?? []
    return (
      <li key={character.id} className="characters-item">
        {refThumbs.length > 0 && (
          <div className="characters-thumb-stack" title={refThumbs.length > 1 ? `${refThumbs.length} 张定妆参考图` : undefined}>
            <img
              className="characters-thumb"
              src={`/api/projects/${project.id}/assets/${refThumbs[0].id}`}
              alt={`${character.name} 参考图`}
            />
            {refThumbs.length > 1 && <span className="characters-thumb-count">×{refThumbs.length}</span>}
          </div>
        )}
        <div className="characters-item-main">
          <div className="characters-item-head">
            <span className="characters-name">{character.name}</span>
            <span className="characters-role">{CHARACTER_ROLE_LABEL[character.role]}</span>
            {character.alwaysInclude && <span className="characters-always">常驻 A-Roll</span>}
            {character.traits.map((trait, index) => (
              <span key={`${trait}-${index}`} className="characters-trait">{trait}</span>
            ))}
          </div>
          {character.appearance && <p className="characters-desc">{character.appearance}</p>}
          {sequences.length > 0 && (
            <div className="characters-mentions">
              <span className="characters-mentions-label">提及镜头</span>
              {sequences.map((sequence) => (
                <span key={sequence} className="characters-mention">镜头 {String(sequence).padStart(2, '0')}</span>
              ))}
            </div>
          )}
        </div>
        <div className="characters-item-actions">
          <button className="icon-button" aria-label="编辑角色" onClick={() => startEdit(character)}><Pencil size={14} /></button>
          <button className="icon-button" aria-label="删除角色" onClick={() => remove(character)}><Trash2 size={14} /></button>
        </div>
      </li>
    )
  }

  const total = characters?.length ?? 0

  return (
    <Dialog open={open} title="角色库" onClose={onClose} wide>
      <div className="characters-body">
        <p className="characters-note">角色的外观锁定会直接注入每个相关镜头的生成提示词,并写入 DESIGN.md,保证同一角色跨镜头长相一致。</p>
        {characters === null ? (
          <p className="characters-loading">正在加载角色…</p>
        ) : total === 0 && !form ? (
          <div className="characters-empty">
            <Users size={26} />
            <p>还没有角色。把讲解员、吉祥物、嘉宾的长相和服装定义成角色,只要镜头文案或画面描述里提到 TA,生成提示词就会自动带上外观锁定,几十个镜头保持同一副长相。</p>
            <Button variant="primary" icon={<Plus size={14} />} onClick={() => setForm({ ...EMPTY_FORM })}>新建第一个角色</Button>
          </div>
        ) : (
          <>
            <div className="characters-toolbar">
              <span className="characters-count">共 {total} 个角色</span>
              <Button icon={<Plus size={14} />} onClick={() => setForm({ ...EMPTY_FORM })} disabled={Boolean(form && !form.id)}>
                新建角色
              </Button>
            </div>
            {form && !form.id && renderForm()}
            <ul className="characters-list">
              {characters.map((character) =>
                form?.id === character.id
                  ? <li key={character.id} className="characters-form-row">{renderForm()}</li>
                  : renderItem(character),
              )}
            </ul>
          </>
        )}
      </div>
    </Dialog>
  )
}
