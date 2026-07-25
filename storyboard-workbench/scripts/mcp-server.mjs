#!/usr/bin/env node
/**
 * 分镜台 MCP server（stdio 传输）
 *
 * 定位：薄壳网关——把本地分镜台 dev server 的 REST API 暴露成 MCP 工具，
 * 让 Claude Desktop / Cursor / codex CLI 等 AI 客户端直接"看见并调用"软件功能。
 * 本文件只做 HTTP 转发 + 响应精简，不直接读写 .storyboard-data（数据一致性由 API 层保证）。
 *
 * 运行前提：分镜台 dev server 已启动（项目目录 pnpm dev，默认 http://localhost:3107）。
 * base 地址可用环境变量 STORYBOARD_BASE 或命令行 --base=http://localhost:3200 覆盖。
 *
 * 安全边界：只暴露读取与"增量创建"类操作；删除/回收站等破坏性端点刻意不暴露
 * （理由见 docs/research/2026-07-20-MCP-server调研与实现.md）。
 *
 * 注意：stdio 传输下 stdout 只能写 JSON-RPC 消息，所有日志必须走 stderr。
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

// ---------------------------------------------------------------------------
// 基础配置：API base 解析（命令行 --base= 优先，其次环境变量，最后默认 3107 端口）
// ---------------------------------------------------------------------------
function resolveBase() {
  const cliArg = process.argv.find((arg) => arg.startsWith('--base='))
  const raw = cliArg ? cliArg.slice('--base='.length) : process.env.STORYBOARD_BASE || 'http://localhost:3107'
  return raw.replace(/\/$/, '')
}
const BASE = resolveBase()

/** 查询类请求超时（毫秒）；生成类（AI 调用）单独放宽 */
const QUERY_TIMEOUT = 30_000
const GENERATE_TIMEOUT = 600_000
const EXTRACT_TIMEOUT = 180_000

// ---------------------------------------------------------------------------
// HTTP 薄壳：统一请求 + 错误翻译
// ---------------------------------------------------------------------------

/**
 * 调用分镜台 API。成功返回 data 字段；失败抛带中文提示的 Error。
 * dev server 未启动（连接被拒）时给出明确的启动指引，这是 AI 侧最常见的故障。
 */
async function callApi(pathname, { method = 'GET', body, timeout = QUERY_TIMEOUT } = {}) {
  const url = `${BASE}${pathname}`
  let response
  try {
    response = await fetch(url, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeout),
    })
  } catch (error) {
    const cause = error?.cause?.code || error?.code || ''
    if (error?.name === 'TimeoutError') {
      throw new Error(`请求 ${url} 超时（${Math.round(timeout / 1000)} 秒）。生成类操作耗时较长，可稍后用 get_project / get_pipeline_status 查看结果。`)
    }
    if (cause === 'ECONNREFUSED' || /fetch failed/i.test(String(error?.message))) {
      throw new Error(
        `无法连接分镜台 dev server（${BASE}）。请先在项目目录运行 pnpm dev（默认端口 3107）；` +
          `若端口不同，用环境变量 STORYBOARD_BASE 或启动参数 --base=http://localhost:<端口> 指定。`,
      )
    }
    throw new Error(`请求 ${url} 失败：${error?.message || error}`)
  }
  const text = await response.text()
  let json
  try {
    json = text ? JSON.parse(text) : {}
  } catch {
    throw new Error(`API 返回了非 JSON 响应（HTTP ${response.status}）：${text.slice(0, 200)}`)
  }
  if (!response.ok || json.error) {
    const err = json.error || {}
    const retryHint = err.retryable ? '（可重试）' : ''
    throw new Error(`API 错误 [${err.code || response.status}]${retryHint}：${err.message || text.slice(0, 200)}`)
  }
  return json.data
}

/** 工具成功结果：文本内容（拼装为 AI 易读的格式，省 token） */
function ok(text) {
  return { content: [{ type: 'text', text }] }
}

/** 工具失败结果：isError 让客户端知道调用失败但对话可继续 */
function fail(error) {
  return { content: [{ type: 'text', text: String(error?.message || error) }], isError: true }
}

/** 包一层 try/catch，工具 handler 内的异常统一转 isError 结果而不是崩掉进程 */
function guard(handler) {
  return async (args) => {
    try {
      return await handler(args)
    } catch (error) {
      return fail(error)
    }
  }
}

// ---------------------------------------------------------------------------
// 七阶段流水线计算：口径完全对齐 lib/pipeline-status.ts 的 computePipeline
// （.mjs 无法直接 import 项目内 TS 模块，此处基于 API 返回的 project+tasks JSON 复刻；
//   若 lib/pipeline-status.ts 口径调整，此处需同步）
// ---------------------------------------------------------------------------
function computePipeline(project, tasks) {
  const shots = project.shots || []
  const shotCount = shots.length
  const hasScript = (shot) => (shot.scriptText || '').trim().length > 0
  const hasNarration = (shot) => (shot.narration?.durationMs ?? 0) > 0
  const hasBeats = (shot) => (shot.beats?.length ?? 0) > 0
  const hasElements = (shot) => (shot.elements?.length ?? 0) > 0
  const hasPickedAsset = (shot) => Boolean(shot.activeAssetId)
  const hasVideoAsset = (shot) =>
    (shot.assetVersions || []).some((asset) => asset.kind === 'video' && asset.generator !== 'assemble')

  const isInFlight = (task) => task.status === 'pending' || task.status === 'running'
  const isRenderTask = (task) => task.kind === 'final-render' && (task.executor === 'remotion' || task.executor === 'hyperframes')
  const isAssembleTask = (task) => task.executor === 'assemble'

  const scripted = shots.filter(hasScript)
  const narrated = shots.filter(hasNarration)
  const missingVideo = shots.filter((shot) => !hasVideoAsset(shot)).length
  const renderDone = tasks.some((task) => isRenderTask(task) && task.status === 'completed')
  const renderInFlight = tasks.filter((task) => isRenderTask(task) && isInFlight(task)).length
  const assembleDone = tasks.some((task) => isAssembleTask(task) && task.status === 'completed')
  const assembleInFlight = tasks.some((task) => isAssembleTask(task) && isInFlight(task))
  const assembleReady = shotCount > 0 && missingVideo === 0

  return [
    { id: 'script', label: '脚本', done: scripted.length, total: shotCount, ready: shotCount > 0, optional: false,
      next: '调用 generate_script 生成台词脚本' },
    { id: 'narration', label: '配音', done: scripted.filter(hasNarration).length, total: scripted.length, ready: scripted.length > 0, optional: false,
      next: '在软件界面（或 API POST /api/projects/{id}/shots/{shotId}/narration/generate）为镜头生成 TTS 配音' },
    { id: 'beats', label: '节拍', done: narrated.filter(hasBeats).length, total: narrated.length, ready: narrated.length > 0, optional: false,
      next: '调用 API POST /api/projects/{id}/beats/generate 生成节拍单' },
    { id: 'elements', label: '元素', done: shots.filter(hasElements).length, total: shotCount, ready: shotCount > 0, optional: true,
      next: '（可选）为镜头声明元素编排，不阻塞后续' },
    { id: 'visual', label: '画面', done: shots.filter(hasPickedAsset).length, total: shotCount, ready: shotCount > 0, optional: false,
      next: '在软件界面为镜头生成/上传画面并定稿' },
    { id: 'render', label: '成片渲染', done: renderDone ? 1 : 0, total: 1, ready: shotCount > 0, optional: false,
      next: renderInFlight > 0 ? `${renderInFlight} 个渲染任务进行中，可稍后再查` : '在软件界面发起 Remotion / HyperFrames 渲染' },
    { id: 'assemble', label: '全片合成', done: assembleDone ? 1 : 0, total: 1, ready: assembleReady, optional: false,
      next: assembleInFlight ? '合成任务进行中，可稍后再查'
        : assembleReady ? '前置就绪，可在软件界面（或 API POST /api/projects/{id}/assemble）发起全片合成'
        : `${missingVideo} 个镜头缺视频资产，先补齐画面阶段` },
  ]
}

function stageState(stage) {
  if (stage.total > 0 && stage.done >= stage.total) return '✅ 完成'
  if (!stage.ready) return '🔒 锁定'
  if (stage.done > 0) return '🔶 部分'
  return '⬜ 未开始'
}

// ---------------------------------------------------------------------------
// 响应精简助手：只给 AI 看关键字段，避免整包 JSON 撑爆上下文
// ---------------------------------------------------------------------------
function summarizeProject(project) {
  const shots = project.shots || []
  return {
    id: project.id,
    title: project.title,
    brief: project.brief || '（无简介）',
    status: project.status,
    aspectRatio: project.aspectRatio,
    shotCount: shots.length,
    updatedAt: project.updatedAt,
  }
}

function summarizeShot(shot) {
  const script = (shot.scriptText || '').trim()
  return {
    id: shot.id,
    sequence: shot.sequence,
    durationSec: shot.durationSec,
    script: script ? (script.length > 60 ? `${script.slice(0, 60)}…` : script) : '（空）',
    narration: (shot.narration?.durationMs ?? 0) > 0 ? `已配音 ${Math.round(shot.narration.durationMs / 100) / 10}s` : '未配音',
    beats: shot.beats?.length ? `${shot.beats.length} 拍` : '无',
    visual: shot.activeAssetId ? '已定稿' : (shot.assetVersions?.length ? `${shot.assetVersions.length} 版未定稿` : '无画面'),
    review: shot.reviewStatus,
  }
}

const EXTERNAL_TASK_EXECUTORS = new Set(['codex', 'custom'])

function taskApiPath(projectId, taskId) {
  const base = `/api/projects/${encodeURIComponent(projectId)}/tasks`
  return taskId ? `${base}/${encodeURIComponent(taskId)}` : base
}

async function findTask(projectId, taskId) {
  const tasks = await callApi(taskApiPath(projectId))
  const task = (Array.isArray(tasks) ? tasks : []).find((item) => item.id === taskId)
  if (!task) throw new Error(`任务不存在：${taskId}（项目 ${projectId}）`)
  return task
}

async function loadExternalTaskEntries({ projectId, status, executor } = {}) {
  const projects = projectId
    ? [await callApi(`/api/projects/${encodeURIComponent(projectId)}`)]
    : await callApi('/api/projects')
  const groups = await Promise.all(projects.map(async (project) => {
    const tasks = await callApi(taskApiPath(project.id))
    return (Array.isArray(tasks) ? tasks : [])
      .filter((task) => EXTERNAL_TASK_EXECUTORS.has(task.executor))
      .filter((task) => !status || task.status === status)
      .filter((task) => !executor || task.executor === executor)
      .map((task) => ({ project, task }))
  }))
  return groups.flat()
}

function summarizeTaskEntry({ project, task }) {
  const shot = task.shotId ? `镜头 ${task.shotId}` : '整片'
  return `- ${project.title}（${project.id}）｜${task.id}｜${task.kind}/${task.executor}/${task.status}｜${shot}｜尝试 ${task.attempt}/${task.maxAttempts}`
}

function taskOutputDirectory(task) {
  if (task.kind === 'final-render') return 'renders'
  if (!task.shotId) throw new Error(`任务 ${task.id} 缺少 shotId，无法确定素材写入目录。`)
  return `assets/${task.shotId}`
}

function normalizeTaskOutputPath(task, relativePath) {
  const normalized = relativePath.replaceAll('\\', '/')
  const segments = normalized.split('/')
  if (!normalized || path.posix.isAbsolute(normalized) || path.win32.isAbsolute(normalized) || segments.some((part) => !part || part === '.' || part === '..')) {
    throw new Error('relativePath 必须是项目内的规范相对路径，不能包含空段、绝对路径或 ..。')
  }
  const outputDirectory = taskOutputDirectory(task)
  if (!normalized.startsWith(`${outputDirectory}/`)) {
    throw new Error(`该任务只能回填到 ${outputDirectory}/，收到：${normalized}`)
  }
  return normalized
}

// ---------------------------------------------------------------------------
// MCP server 与工具注册
// ---------------------------------------------------------------------------
const server = new McpServer({ name: 'storyboard-workbench', version: '0.2.0' })

server.registerTool(
  'open_storyboard',
  {
    title: '打开 Codex 分镜台',
    description: '确认本地分镜台可用，并返回首页或指定项目的可点击地址。插件模式会在 MCP 启动前自动拉起新版工作台。',
    inputSchema: {
      projectId: z.string().min(1).optional().describe('（可选）直接打开指定项目'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async ({ projectId }) => {
    if (projectId) {
      const project = await callApi(`/api/projects/${encodeURIComponent(projectId)}`)
      return ok(`分镜台已就绪：${BASE}/projects/${encodeURIComponent(projectId)}\n项目：${project.title}`)
    }
    await callApi('/api/projects')
    return ok(`分镜台已就绪：${BASE}`)
  }),
)

server.registerTool(
  'list_projects',
  {
    title: '列出所有项目',
    description:
      '列出分镜台里的全部动画项目（id、标题、状态、镜头数、更新时间）。' +
      '通常是对话的第一步：先看有哪些项目，再用 get_project / get_pipeline_status 深入。' +
      '状态含义：draft=草稿、scripting=写脚本中、producing=制作中、review=审阅中、done=完成。',
    inputSchema: {},
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async () => {
    const projects = await callApi('/api/projects')
    if (!projects.length) return ok('还没有任何项目。可以用 create_project 新建一个。')
    const lines = projects.map((p) => {
      const s = summarizeProject(p)
      return `- ${s.title}（id: ${s.id}）｜状态 ${s.status}｜${s.shotCount} 个镜头｜画幅 ${s.aspectRatio}｜更新于 ${s.updatedAt}`
    })
    return ok(`共 ${projects.length} 个项目：\n${lines.join('\n')}`)
  }),
)

server.registerTool(
  'get_project',
  {
    title: '查看项目详情',
    description:
      '按 id 查看单个项目的概览：标题、简介、状态，以及每个镜头的脚本摘要、配音/节拍/画面进展。' +
      '想知道"整体流水线走到哪一步、下一步该干嘛"请改用 get_pipeline_status。',
    inputSchema: {
      projectId: z.string().min(1).describe('项目 id（可从 list_projects 获取）'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async ({ projectId }) => {
    const project = await callApi(`/api/projects/${encodeURIComponent(projectId)}`)
    const s = summarizeProject(project)
    const shotLines = (project.shots || []).map((shot) => {
      const v = summarizeShot(shot)
      return `  ${v.sequence}. [${v.id}] ${v.durationSec}s｜${v.script}｜配音:${v.narration}｜节拍:${v.beats}｜画面:${v.visual}｜审阅:${v.review}`
    })
    return ok(
      `项目「${s.title}」（id: ${s.id}）\n状态：${s.status}｜画幅：${s.aspectRatio}｜镜头数：${s.shotCount}\n简介：${s.brief}\n` +
        (shotLines.length ? `镜头清单：\n${shotLines.join('\n')}` : '（还没有镜头，可用 generate_script 生成）'),
    )
  }),
)

server.registerTool(
  'create_project',
  {
    title: '新建项目',
    description:
      '新建一个动画项目。只需给标题和简介；generateScript 为 true（默认）时会同步调 AI 生成分镜脚本，' +
      '耗时可能 1~3 分钟，请耐心等待返回。若想先建空项目再单独生成脚本，传 generateScript: false，之后调 generate_script。' +
      '可选 styleId 绑定视觉风格（可先用 list_styles 查可用风格）。',
    inputSchema: {
      title: z.string().min(1).max(120).describe('项目标题，如"黑洞是怎么形成的"'),
      brief: z.string().default('').describe('内容简介/创作方向，AI 生成脚本时的主要依据，建议写清楚受众与要点'),
      aspectRatio: z.enum(['16:9', '9:16', '1:1', '4:3', '4:5']).default('16:9').describe('画幅比例，横屏科普常用 16:9，短视频用 9:16'),
      shotCount: z.number().int().min(1).max(100).default(6).describe('镜头数量（默认 6）'),
      styleId: z.string().optional().describe('（可选）风格预设 id，来自 list_styles'),
      generateScript: z.boolean().default(true).describe('是否创建后立即生成脚本（默认 true，同步等待 AI）'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  guard(async (args) => {
    const project = await callApi('/api/projects', { method: 'POST', body: args, timeout: GENERATE_TIMEOUT })
    const s = summarizeProject(project)
    const scripted = (project.shots || []).filter((shot) => (shot.scriptText || '').trim()).length
    return ok(
      `项目已创建：「${s.title}」（id: ${s.id}），状态 ${s.status}，${s.shotCount} 个镜头（其中 ${scripted} 个已有脚本）。\n` +
        `下一步建议：用 get_pipeline_status 查看七阶段进度；脚本不满意可用 generate_script 重新生成。`,
    )
  }),
)

server.registerTool(
  'generate_script',
  {
    title: '生成分镜脚本',
    description:
      '为已有项目调 AI 生成/重写分镜脚本（每个镜头的台词与画面提示词）。同步执行，耗时约 1~3 分钟。' +
      'mode=general 通用叙事；mode=science 走科普专用生成器（结构化科普叙事，支持受众与误解纠正）。' +
      'theme 缺省时自动用项目简介或标题。replace=true（默认）替换全部镜头，false 则在现有镜头后追加。',
    inputSchema: {
      projectId: z.string().min(1).describe('项目 id'),
      mode: z.enum(['general', 'science']).default('general').describe('general=通用叙事；science=科普专用'),
      theme: z.string().optional().describe('主题；缺省用项目简介或标题'),
      shotCount: z.number().int().min(1).max(100).optional().describe('目标镜头数；缺省沿用项目当前镜头数'),
      replace: z.boolean().default(true).describe('true=替换现有镜头（原镜头会先自动备份），false=追加'),
      audience: z.string().optional().describe('（可选）目标受众，如"高中生"；science 模式支持 general/kids/expert 等'),
      tone: z.string().optional().describe('（可选）语气基调，如"轻松幽默"'),
      misconceptions: z.array(z.string()).optional().describe('（可选，仅 science 模式）观众常见误解列表，生成时会针对性纠正'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  guard(async ({ projectId, mode, theme, shotCount, replace, audience, tone, misconceptions }) => {
    // general 模式 API 要求 theme/aspectRatio/shotCount 全给：先取项目回填，AI 只用给项目 id 就能跑
    const project = await callApi(`/api/projects/${encodeURIComponent(projectId)}`)
    const body = {
      mode,
      theme: theme || project.brief || project.title,
      aspectRatio: project.aspectRatio,
      shotCount: shotCount || Math.max(1, (project.shots || []).length) || 6,
      replace,
      ...(audience ? { audience } : {}),
      ...(tone ? { tone } : {}),
      ...(mode === 'science' && misconceptions?.length ? { misconceptions } : {}),
    }
    const updated = await callApi(`/api/projects/${encodeURIComponent(projectId)}/script/generate`, {
      method: 'POST', body, timeout: GENERATE_TIMEOUT,
    })
    const shots = updated.shots || []
    const preview = shots.slice(0, 3).map((shot) => `  ${shot.sequence}. ${(shot.scriptText || '').slice(0, 50)}…`).join('\n')
    return ok(
      `脚本生成完成：项目「${updated.title}」现有 ${shots.length} 个镜头。前 3 个镜头预览：\n${preview}\n` +
        `完整内容可用 get_project 查看；下一步通常是配音（见 get_pipeline_status）。`,
    )
  }),
)

server.registerTool(
  'get_pipeline_status',
  {
    title: '查看流水线进度',
    description:
      '查看项目在生产流水线七阶段（脚本→配音→节拍→元素→画面→成片渲染→全片合成）的完成度，' +
      '并给出下一步行动建议。AI 判断"这个项目接下来该干嘛"应首选此工具。',
    inputSchema: {
      projectId: z.string().min(1).describe('项目 id'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async ({ projectId }) => {
    const [project, tasks] = await Promise.all([
      callApi(`/api/projects/${encodeURIComponent(projectId)}`),
      callApi(`/api/projects/${encodeURIComponent(projectId)}/tasks`),
    ])
    const stages = computePipeline(project, Array.isArray(tasks) ? tasks : [])
    const lines = stages.map((stage) => {
      const state = stageState(stage)
      const optional = stage.optional ? '（可选）' : ''
      return `${state} ${stage.label}${optional}：${stage.done}/${stage.total}`
    })
    // 第一个未完成的必需阶段即"当前卡点"，附上行动建议
    const blocking = stages.find((stage) => !stage.optional && !(stage.total > 0 && stage.done >= stage.total))
    const nextHint = blocking
      ? `\n当前卡点：「${blocking.label}」阶段。建议：${blocking.next}`
      : '\n七阶段全部完成，可以导出成片了。'
    const inFlight = (Array.isArray(tasks) ? tasks : []).filter((t) => t.status === 'pending' || t.status === 'running')
    const taskHint = inFlight.length ? `\n进行中的任务：${inFlight.length} 个（${inFlight.map((t) => `${t.executor}:${t.status}`).join('、')}）` : ''
    return ok(`项目「${project.title}」流水线进度：\n${lines.join('\n')}${nextHint}${taskHint}`)
  }),
)

server.registerTool(
  'list_tasks',
  {
    title: '列出 Codex 素材任务',
    description:
      '列出 executor=codex/custom 的素材任务。可按项目、状态和执行器过滤；' +
      '领取前先用它确认队列，再用 get_task 查看单个任务全文或 claim_next_task 领取。',
    inputSchema: {
      projectId: z.string().min(1).optional().describe('（可选）只列出指定项目的任务'),
      status: z.enum(['pending', 'running', 'completed', 'failed', 'cancelled']).optional().describe('（可选）按任务状态过滤'),
      executor: z.enum(['codex', 'custom']).optional().describe('（可选）按外部执行器过滤'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async (filters) => {
    const entries = await loadExternalTaskEntries(filters)
    if (!entries.length) return ok('当前没有匹配的 Codex/custom 素材任务。')
    return ok(`匹配到 ${entries.length} 个任务：\n${entries.map(summarizeTaskEntry).join('\n')}`)
  }),
)

server.registerTool(
  'get_task',
  {
    title: '读取素材任务全文',
    description:
      '读取单个任务的完整 JSON 快照，包含比例、时长、台词、画面提示、角色外观锁定、' +
      '风格 styleSuffix、运动规格、配音、节拍、驳回原因与参考素材。生成前必须完整读取。',
    inputSchema: {
      projectId: z.string().min(1).describe('项目 id'),
      taskId: z.string().min(1).describe('任务 id'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async ({ projectId, taskId }) => {
    const task = await findTask(projectId, taskId)
    const outputDirectory = taskOutputDirectory(task)
    return ok(`任务全文（允许写入 ${outputDirectory}/）：\n${JSON.stringify(task, null, 2)}`)
  }),
)

server.registerTool(
  'claim_next_task',
  {
    title: '领取下一个素材任务',
    description:
      '原子领取一个 pending 的 codex/custom 任务并返回完整任务 JSON。一次只领取一个；' +
      '领取后必须按任务快照生成素材，再调用 complete_task 或 fail_task 回报。',
    inputSchema: {
      executor: z.enum(['codex', 'custom']).optional().describe('（可选）只领取指定执行器；缺省两类都可领取'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  guard(async ({ executor }) => {
    const entries = await loadExternalTaskEntries({ status: 'pending', executor })
    for (const { project, task } of entries) {
      try {
        const claimed = await callApi(taskApiPath(project.id, task.id), {
          method: 'PATCH', body: { action: 'claim' },
        })
        return ok(
          `已领取项目「${project.title}」的任务 ${claimed.id}。` +
          `允许写入 ${taskOutputDirectory(claimed)}/；完成后调用 complete_task，失败调用 fail_task。\n` +
          `任务全文：\n${JSON.stringify(claimed, null, 2)}`,
        )
      } catch (error) {
        const message = String(error?.message || error)
        if (/API 错误 \[(TASK_NOT_AVAILABLE|TASK_CLAIM_RETRY)\]/.test(message)) continue
        throw error
      }
    }
    return ok('当前没有可领取的 Codex/custom 素材任务。')
  }),
)

server.registerTool(
  'complete_task',
  {
    title: '完成并回填素材任务',
    description:
      '把已经生成并写入项目目录的文件回填给运行中的任务。asset 任务只能写 assets/<shotId>/，' +
      'final-render 任务只能写 renders/；软件会把素材作为新版本登记，不覆盖旧素材。',
    inputSchema: {
      projectId: z.string().min(1).describe('项目 id'),
      taskId: z.string().min(1).describe('运行中的任务 id'),
      relativePath: z.string().min(1).describe('项目内相对路径，如 assets/shot_x/frame.png'),
      mimeType: z.string().min(1).describe('文件 MIME 类型，如 image/png 或 video/mp4'),
      fileSize: z.number().int().nonnegative().describe('文件实际字节数'),
      model: z.string().min(1).optional().describe('（可选）生成模型名称'),
      source: z.string().min(1).default('codex-mcp').describe('来源标识'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  guard(async ({ projectId, taskId, relativePath, mimeType, fileSize, model, source }) => {
    const task = await findTask(projectId, taskId)
    if (task.status !== 'running') throw new Error(`任务 ${taskId} 当前状态为 ${task.status}，只有 running 任务可以完成。`)
    const normalized = normalizeTaskOutputPath(task, relativePath)
    const output = {
      relativePath: normalized,
      mimeType,
      fileName: path.posix.basename(normalized),
      fileSize,
      ...(model ? { model } : {}),
      source: source || 'codex-mcp',
    }
    const completed = await callApi(taskApiPath(projectId, taskId), {
      method: 'PATCH', body: { action: 'complete', output },
    })
    return ok(`任务 ${completed.id} 已完成并回填：${normalized}`)
  }),
)

server.registerTool(
  'fail_task',
  {
    title: '报告素材任务失败',
    description:
      '把运行中的 codex/custom 任务标记为失败并记录可执行原因。原因应写清失败步骤、缺少条件和建议动作，供界面重试。',
    inputSchema: {
      projectId: z.string().min(1).describe('项目 id'),
      taskId: z.string().min(1).describe('运行中的任务 id'),
      error: z.string().trim().min(1).max(2000).describe('失败原因与建议动作'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  guard(async ({ projectId, taskId, error }) => {
    const task = await findTask(projectId, taskId)
    if (task.status !== 'running') throw new Error(`任务 ${taskId} 当前状态为 ${task.status}，只有 running 任务可以报告失败。`)
    const failed = await callApi(taskApiPath(projectId, taskId), {
      method: 'PATCH', body: { action: 'fail', error },
    })
    return ok(`任务 ${failed.id} 已标记失败：${failed.error}`)
  }),
)

server.registerTool(
  'list_styles',
  {
    title: '列出风格库',
    description:
      '列出风格库中的视觉风格预设（内置+自定义），返回 id、名称、分类、适用场景。' +
      '建项目（create_project 的 styleId）或给项目换风格前先用它查可用风格。',
    inputSchema: {
      keyword: z.string().optional().describe('（可选）关键词，按名称/分类/描述过滤'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async ({ keyword }) => {
    const styles = await callApi('/api/library/styles')
    const kw = (keyword || '').trim().toLowerCase()
    const filtered = kw
      ? styles.filter((style) =>
          [style.name, style.nameEn, style.category, style.description, style.suitableFor]
            .filter(Boolean).some((field) => String(field).toLowerCase().includes(kw)))
      : styles
    if (!filtered.length) return ok(kw ? `没有匹配"${keyword}"的风格。可不带关键词重查全量。` : '风格库为空。')
    // 全量可能上百条：限制输出条数防止撑爆上下文
    const MAX = 40
    const lines = filtered.slice(0, MAX).map((style) =>
      `- ${style.name}（id: ${style.id}）｜${style.category}｜${(style.description || style.suitableFor || '').slice(0, 40)}`)
    const more = filtered.length > MAX ? `\n（共 ${filtered.length} 条，仅显示前 ${MAX} 条，可用 keyword 缩小范围）` : ''
    return ok(`匹配到 ${filtered.length} 个风格：\n${lines.join('\n')}${more}`)
  }),
)

const IMAGE_MIME_BY_EXT = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }
/** 与 API 服务端上限一致（4MB dataURL 兜底）；前端约定 2MB，超 2MB 先提示 */
const MAX_DATA_URL = 4 * 1024 * 1024

server.registerTool(
  'extract_style',
  {
    title: '从参考图提取风格',
    description:
      '把一张参考图交给视觉模型分析，提取出可复用的风格预设（配色/字体/质感/运动基调等）并存入自定义风格库。' +
      'imagePath（本地绝对路径）和 imageUrl（http/https 地址）二选一。仅支持 png/jpeg/webp，且 base64 后需 ≤4MB（建议原图 ≤2MB）。' +
      '需要软件已在"设置→文本服务"配置支持图片输入的模型。耗时约 10~120 秒。' +
      '默认直接入库（confirm=true）；传 confirm=false 只返回风格草稿供预览，不入库。',
    inputSchema: {
      imagePath: z.string().optional().describe('本地图片绝对路径，如 E:\\\\refs\\\\style.png（与 imageUrl 二选一）'),
      imageUrl: z.string().optional().describe('图片 URL（http/https，与 imagePath 二选一）'),
      confirm: z.boolean().default(true).describe('true=分析后直接存入风格库；false=仅返回草稿预览'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  guard(async ({ imagePath, imageUrl, confirm }) => {
    if (!imagePath && !imageUrl) throw new Error('请提供 imagePath（本地绝对路径）或 imageUrl（http/https）之一。')
    // 第一步：拿到图片字节并组 base64 dataURL（API 只收 dataURL）
    let buffer, mime
    if (imagePath) {
      const ext = path.extname(imagePath).toLowerCase()
      mime = IMAGE_MIME_BY_EXT[ext]
      if (!mime) throw new Error(`不支持的图片格式"${ext}"：仅支持 png/jpg/jpeg/webp。`)
      buffer = await readFile(imagePath).catch(() => { throw new Error(`读取图片失败：${imagePath} 不存在或无权限。请确认是绝对路径。`) })
    } else {
      const response = await fetch(imageUrl, { signal: AbortSignal.timeout(QUERY_TIMEOUT) })
      if (!response.ok) throw new Error(`下载图片失败：HTTP ${response.status}（${imageUrl}）`)
      mime = (response.headers.get('content-type') || '').split(';')[0].trim()
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(mime)) {
        throw new Error(`URL 返回的类型是"${mime || '未知'}"：仅支持 png/jpeg/webp 图片。`)
      }
      buffer = Buffer.from(await response.arrayBuffer())
    }
    const dataUrl = `data:${mime};base64,${buffer.toString('base64')}`
    if (dataUrl.length > MAX_DATA_URL) {
      throw new Error(`图片过大（base64 后 ${(dataUrl.length / 1024 / 1024).toFixed(1)}MB > 4MB 上限）：请压缩到 2MB 以内再试。`)
    }
    // 第二步：调视觉模型分析出风格草稿
    const preset = await callApi('/api/library/styles/extract', {
      method: 'POST', body: { imageDataUrl: dataUrl }, timeout: EXTRACT_TIMEOUT,
    })
    if (!confirm) {
      return ok(`风格草稿（未入库，确认满意后可再调 extract_style 并 confirm=true，或直接把草稿交给用户看）：\n${JSON.stringify(preset, null, 2)}`)
    }
    // 第三步：确认入库（与前端"预览→确认"两步一致，这里代 AI 一次走完）
    const saved = await callApi('/api/library/styles/extract', {
      method: 'POST', body: { confirm: true, preset }, timeout: QUERY_TIMEOUT,
    })
    return ok(
      `风格已提取并入库：「${saved.name}」（id: ${saved.id}）｜分类 ${saved.category}｜` +
        `配色 bg=${saved.palette?.bg} primary=${saved.palette?.primary}。\n建项目时可将此 id 作为 create_project 的 styleId。`,
    )
  }),
)

server.registerTool(
  'search_sfx',
  {
    title: '搜索音效库',
    description:
      '按关键词/事件标签搜索全局音效库，返回音效名称、时长、标签、授权信息。' +
      '标签枚举：whoosh(嗖)、pop(弹出)、tick(滴答)、impact(撞击)、riser(上升渐强)、ding(叮)、rumble(轰隆)、shimmer(闪烁)、custom。' +
      '不传任何参数则列出全库。',
    inputSchema: {
      keyword: z.string().optional().describe('（可选）关键词，匹配音效名称（不区分大小写）'),
      tag: z.enum(['whoosh', 'pop', 'tick', 'impact', 'riser', 'ding', 'rumble', 'shimmer', 'custom']).optional()
        .describe('（可选）按事件类型标签精确过滤'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  guard(async ({ keyword, tag }) => {
    const { entries } = await callApi('/api/sfx')
    const kw = (keyword || '').trim().toLowerCase()
    const filtered = entries.filter((entry) => {
      const kwHit = !kw || entry.name.toLowerCase().includes(kw) || (entry.tags || []).some((t) => t.includes(kw))
      const tagHit = !tag || (entry.tags || []).includes(tag)
      return kwHit && tagHit
    })
    if (!filtered.length) {
      return ok(entries.length
        ? `音效库共 ${entries.length} 条，但没有匹配（keyword=${keyword || '无'}, tag=${tag || '无'}）。可换关键词或不带条件列全库。`
        : '音效库为空。可在软件界面上传音效，或用 scripts/import-sfx.mjs 批量导入。')
    }
    const MAX = 50
    const lines = filtered.slice(0, MAX).map((entry) => {
      const dur = entry.durationMs ? `${(entry.durationMs / 1000).toFixed(1)}s` : '时长未知'
      const license = entry.license ? `｜授权 ${entry.license}` : ''
      return `- ${entry.name}（id: ${entry.id}）｜${dur}｜标签 [${(entry.tags || []).join(', ') || '无'}]${license}`
    })
    const more = filtered.length > MAX ? `\n（共 ${filtered.length} 条，仅显示前 ${MAX} 条）` : ''
    return ok(`匹配到 ${filtered.length} 条音效：\n${lines.join('\n')}${more}`)
  }),
)

// ---------------------------------------------------------------------------
// 启动：stdio 传输（日志一律走 stderr，stdout 是 JSON-RPC 专用通道）
// ---------------------------------------------------------------------------
const transport = new StdioServerTransport()
await server.connect(transport)
console.error(`[storyboard-mcp] 已启动（stdio），API base: ${BASE}`)
