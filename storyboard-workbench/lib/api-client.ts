import type { CreateProjectInput, MotionPreset, Project, PublicSettings, StylePreset } from '@/lib/contracts'
import type { BrowseStyleSummary } from '@/components/library/style-summary'
import type { QcReport } from '@/lib/library/qc-rules'
import type { SeamLintIssue } from '@/lib/library/seam-rules'
import type { SfxCueSheetRow } from '@/lib/library/sfx-map'
import type { StyleRecommendation } from '@/lib/library/style-recommender'
import type { TastingBoard, TastingCount } from '@/lib/style-tasting'
import type { WovenCue } from '@/lib/sound-weave'

type ApiErrorPayload = { error?: { message?: string } }

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as ApiErrorPayload
    throw new Error(body.error?.message || `请求失败 (${response.status})`)
  }
  const body = (await response.json()) as { data: T }
  return body.data
}

const json = (method: string, body?: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: body === undefined ? undefined : JSON.stringify(body),
})

export const api = {
  getProject: (id: string) => request<Project>(`/api/projects/${id}`),
  createProject: (input: CreateProjectInput) => request<Project>('/api/projects', json('POST', input)),
  // colorScript 允许显式 null=停用(JSON 丢 undefined 键,null 才能穿透浅合并删除该字段)
  // Omit 后再并入:直接交叉会让 Partial<Project> 的 colorScript 类型吸收掉 | null
  patchProject: (id: string, patch: Partial<Omit<Project, 'colorScript'>> & { colorScript?: Project['colorScript'] | null }) =>
    request<Project>(`/api/projects/${id}`, json('PATCH', patch)),
  deleteProject: (id: string) => request<{ deleted: true }>(`/api/projects/${id}`, { method: 'DELETE' }),
  duplicateProject: (id: string) => request<Project>(`/api/projects/${id}/duplicate`, { method: 'POST' }),
  getDesign: (id: string) => request<string>(`/api/projects/${id}/design`),
  saveDesign: (id: string, content: string) =>
    request<{ saved: true }>(`/api/projects/${id}/design`, json('PUT', { content })),
  getMotion: (id: string) => request<string>(`/api/projects/${id}/motion`),
  saveMotion: (id: string, content: string) =>
    request<{ saved: true }>(`/api/projects/${id}/motion`, json('PUT', { content })),
  applyStyle: (id: string, styleId: string) =>
    request<{ applied: true; styleId: string; name: string }>(
      `/api/projects/${id}/apply-style`,
      json('POST', { styleId }),
    ),
  getStyles: () => request<StylePreset[]>('/api/library/styles'),
  // 浏览场景的瘦身列表（约 295KB vs 全量 3.5MB）：卡片/筛选/缩略图字段 + auditPassed
  getStyleSummaries: () => request<BrowseStyleSummary[]>('/api/library/styles?view=summary'),
  // 单风格全量详情（design 全文 + promptKit）：打开详情弹窗时按需拉取
  getStyleDetail: (styleId: string) =>
    request<StylePreset & { auditPassed?: boolean }>(`/api/library/styles/${encodeURIComponent(styleId)}`),
  createStyle: (payload: unknown) => request<StylePreset>('/api/library/styles', json('POST', payload)),
  deleteStyle: (styleId: string) =>
    request<{ deleted: true }>(`/api/library/styles/${styleId}`, { method: 'DELETE' }),
  getMotionLibrary: () =>
    request<{ constitution: string; presets: MotionPreset[] }>('/api/library/motion'),
  createMotionPreset: (payload: unknown) => request<MotionPreset>('/api/library/motion', json('POST', payload)),
  deleteMotionPreset: (presetId: string) =>
    request<{ deleted: true }>(`/api/library/motion/${presetId}`, { method: 'DELETE' }),
  lintSeams: (id: string) => request<{ issues: SeamLintIssue[] }>(`/api/projects/${id}/seam-lint`),
  getQcReport: (id: string) => request<QcReport>(`/api/projects/${id}/qc`),
  getSfxCueSheet: (id: string) => request<{ rows: SfxCueSheetRow[] }>(`/api/projects/${id}/sfx-cue-sheet`),
  // 品味试吃板：按简介从全库选出 count 个彼此距离最大的迥异方向（「最不一样的」）
  getStyleTasting: (brief: string, count?: TastingCount) =>
    request<TastingBoard>(
      `/api/library/styles/tasting?brief=${encodeURIComponent(brief)}${count ? `&count=${count}` : ''}`,
    ),
  // 风格推荐：按简介推荐最匹配的候选（「最像的」，与 tasting 互补）
  getStyleRecommendations: (brief: string, topN?: number) =>
    request<StyleRecommendation[]>(
      `/api/library/styles/recommend?brief=${encodeURIComponent(brief)}${topN ? `&topN=${topN}` : ''}`,
    ),
  // 运动音效编织：dryRun=true 只预览编织结果，false 时写回各镜 sound.sfx
  weaveSfx: (id: string, dryRun: boolean) =>
    request<{ shots: Array<{ shotId: string; cues: WovenCue[] }>; applied: boolean }>(
      `/api/projects/${id}/sound/weave`,
      json('POST', { dryRun }),
    ),
  // 配音（V3 audio-first）：生成 TTS 任务 / 上传录音 / 重新对齐 / 批量同步时长
  generateNarration: (projectId: string, shotId: string, payload?: { voice?: string }) =>
    request<unknown>(`/api/projects/${projectId}/shots/${shotId}/narration/generate`, json('POST', payload ?? {})),
  uploadNarration: (projectId: string, shotId: string, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return request<Project>(`/api/projects/${projectId}/shots/${shotId}/narration/upload`, { method: 'POST', body: form })
  },
  alignNarration: (projectId: string, shotId: string) =>
    request<Project>(`/api/projects/${projectId}/shots/${shotId}/narration/align`, json('POST', {})),
  syncNarrationDurations: (projectId: string, shotIds?: string[]) =>
    request<Project>(`/api/projects/${projectId}/narration/sync-durations`, json('POST', { shotIds })),
  // 节拍单：AI 把旁白词级时间戳映射为元素动画事件
  generateBeats: (projectId: string, shotId: string) =>
    request<Project>(`/api/projects/${projectId}/shots/${shotId}/beats/generate`, json('POST', {})),
  generateAllBeats: (projectId: string) =>
    request<Project>(`/api/projects/${projectId}/beats/generate`, json('POST', {})),
  generateScript: (id: string, payload: unknown) =>
    request<Project>(`/api/projects/${id}/script/generate`, json('POST', payload)),
  createTasks: (id: string, payload: unknown) =>
    request<unknown[]>(`/api/projects/${id}/tasks`, json('POST', payload)),
  getTasks: (id: string) => request<unknown[]>(`/api/projects/${id}/tasks`),
  updateTask: (projectId: string, taskId: string, payload: unknown) =>
    request<unknown>(`/api/projects/${projectId}/tasks/${taskId}`, json('PATCH', payload)),
  getSettings: () => request<PublicSettings>('/api/settings'),
  saveSettings: (payload: unknown) => request<PublicSettings>('/api/settings', json('PUT', payload)),
  checkSettings: (payload: unknown) => request<unknown>('/api/settings/check', json('POST', payload)),
}

export function assetUrl(projectId: string, assetId: string) {
  return `/api/projects/${projectId}/assets/${assetId}`
}
