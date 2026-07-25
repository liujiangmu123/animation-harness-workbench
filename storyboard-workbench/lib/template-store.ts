/**
 * 模板存取层：内置模板常驻代码（template-seeds），用户自建模板落 .storyboard-data/templates/。
 * 每个模板独立一个 <id>.json 文件，复用 project-store 的原子写（临时文件 + rename）。
 * 本层只 import project-store，不改它。
 */
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import type { z } from 'zod'
import type { Project } from '@/lib/contracts'
import { AppError } from '@/lib/errors'
import { applyStyleToProject, listMotionPresets } from '@/lib/library-store'
import { BUILTIN_TEMPLATES } from '@/lib/library/template-seeds'
import { resolveInside, safeId } from '@/lib/path-safety'
import { extractTemplate, instantiateTemplate } from '@/lib/project-template'
import {
  DATA_ROOT,
  atomicWriteJson,
  createProject,
  getProject,
  readStyleMeta,
  updateProject,
} from '@/lib/project-store'
import {
  ExtractTemplateRequestSchema,
  ProjectTemplateSchema,
  TemplateInstantiateInputSchema,
  type ProjectTemplate,
} from '@/lib/template-contracts'

export const TEMPLATES_ROOT = path.join(DATA_ROOT, 'templates')

function getTemplateFile(id: string) {
  return resolveInside(TEMPLATES_ROOT, `${safeId(id)}.json`)
}

/** 请求体校验：ZodError 转成 400 级 AppError（与 errorResponse 兜底的 500 区分开） */
function parseRequest<Schema extends z.ZodType>(schema: Schema, value: unknown, message: string): z.output<Schema> {
  const result = schema.safeParse(value)
  if (!result.success) {
    throw new AppError(
      'TEMPLATE_VALIDATION',
      `${message}：${result.error.issues.map((issue) => `${issue.path.join('.')} ${issue.message}`).join('；')}`,
      400,
      false,
      result.error.issues,
    )
  }
  return result.data
}

async function readCustomTemplates(): Promise<ProjectTemplate[]> {
  let names: string[] = []
  try {
    names = (await readdir(TEMPLATES_ROOT)).filter((name) => name.endsWith('.json'))
  } catch {
    return []
  }
  const templates: ProjectTemplate[] = []
  for (const name of names) {
    try {
      const parsed = ProjectTemplateSchema.parse(JSON.parse(await readFile(path.join(TEMPLATES_ROOT, name), 'utf8')))
      templates.push({ ...parsed, builtIn: false })
    } catch {
      // 单个模板文件损坏不拖垮列表
      continue
    }
  }
  return templates.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

/** 列出全部模板：内置在前（真相源随版本升级），用户自建按创建时间倒序 */
export async function listTemplates(): Promise<ProjectTemplate[]> {
  const builtIns = BUILTIN_TEMPLATES.map((template) => ({ ...template, builtIn: true }))
  return [...builtIns, ...(await readCustomTemplates())]
}

export async function getTemplate(templateId: string): Promise<ProjectTemplate> {
  const template = (await listTemplates()).find((item) => item.id === templateId)
  if (!template) throw new AppError('TEMPLATE_NOT_FOUND', '模板不存在', 404)
  return template
}

/**
 * 从项目抽取模板并存为用户模板：
 * - 默认风格：请求未指定时取项目 style.json 快照的 styleId
 * - 槽位能量档：按运动库（内置 + 自建）的预设能量表折算
 */
export async function extractTemplateFromProject(rawRequest: unknown): Promise<ProjectTemplate> {
  const request = parseRequest(ExtractTemplateRequestSchema, rawRequest, '抽取模板请求不合法')
  const project = await getProject(request.projectId)
  const styleId = request.styleId || ((await readStyleMeta(request.projectId))?.styleId ?? '')
  const presetEnergyById = Object.fromEntries((await listMotionPresets()).map((preset) => [preset.id, preset.energy]))
  const template = extractTemplate(project, {
    name: request.name,
    description: request.description,
    author: request.author,
    styleId,
    perShot: request.perShot,
    presetEnergyById,
  })
  if (BUILTIN_TEMPLATES.some((builtIn) => builtIn.id === template.id)) {
    throw new AppError('TEMPLATE_ID_CONFLICT', '模板 id 与内置模板冲突', 409)
  }
  await atomicWriteJson(getTemplateFile(template.id), template)
  return template
}

/**
 * 实例化模板为新项目并落盘（换主题八步流程的步 1-2 自动化部分）：
 * 1. 纯函数实例化（槽位替换/id 重生成/时长占比重排/节拍清时刻）
 * 2. project-store 建项目目录骨架后整体覆写实例化内容
 * 3. 应用模板默认风格（可被 inputs.styleId 覆盖；失败不毁项目）
 */
export async function instantiateTemplateToProject(templateId: string, rawInput: unknown): Promise<Project> {
  const template = await getTemplate(templateId)
  const input = parseRequest(TemplateInstantiateInputSchema, rawInput, '实例化模板请求不合法')
  const draft = instantiateTemplate(template, input)
  // createProject 负责目录骨架（assets/tasks/renders）与 DESIGN/MOTION 默认文件；shots 随后整体替换
  const shell = await createProject({
    title: draft.title,
    brief: draft.brief,
    aspectRatio: draft.aspectRatio,
    shotCount: 1,
    visualDirection: '',
    generateScript: false,
  })
  const project = await updateProject(shell.id, {
    shots: draft.shots,
    science: draft.science,
    status: 'draft',
  })
  const styleId = input.styleId || template.styleId
  if (styleId) {
    try {
      await applyStyleToProject(project.id, styleId)
    } catch (error) {
      // 风格预设缺失只降级为无风格，不毁掉刚建好的项目
      console.warn(`[template-store] 模板 ${templateId} 实例化后应用风格 ${styleId} 失败（项目保留）：`, error)
    }
  }
  return project
}
