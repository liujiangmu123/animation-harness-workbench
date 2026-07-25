# Codex 分镜台完整功能实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个本地优先、可由 Codex 领取任务的完整视频分镜与素材生产工作台。

**Architecture:** Next.js 16 同时承载 React 界面和本地文件 API；所有项目以 JSON、Markdown 和媒体文件保存在 `.storyboard-data/`。独立 Node Worker 通过原子移动领取任务，按执行器生成或回填素材，前端轮询项目状态展示进度。

**Tech Stack:** TypeScript、Next.js 16、React 19、Zod、Lucide React、Vitest、React Testing Library、Playwright、FFmpeg、Remotion、HyperFrames。

## Global Constraints

- 本地单用户应用，不实现账号、云数据库、计费和团队权限。
- 项目、脚本、素材、任务、DESIGN.md 和渲染结果必须保存在本地文件系统。
- 媒体路径必须是项目目录内相对路径，拒绝绝对路径、`..` 和符号链接越界。
- API Key 只来自 `.env.local` 或进程环境变量，不写入项目 JSON 和导出包。
- 外部生成能力不可用时，编辑、本地上传、Codex 队列和导入导出仍可运行。
- UI 使用浅灰工作区、白色表格、细边框、青色主操作色，卡片圆角不超过 8px。
- 所有功能切片先写测试并验证失败，再实现并验证通过。

---

## 文件结构

```text
app/
├── api/                         # 本地文件 API 路由
├── projects/[projectId]/page.tsx
├── globals.css
├── layout.tsx
└── page.tsx
components/
├── projects/                    # 项目首页、创建弹窗、项目卡片
├── storyboard/                  # 工具栏、分镜表、镜头行
├── assets/                      # 上传、预览、版本、验收
├── tasks/                       # 任务抽屉和状态
├── settings/                    # 服务和运行环境设置
└── ui/                          # Button、Dialog、Select、Toast
lib/
├── contracts.ts                 # Zod schema 和共享类型
├── project-store.ts             # 原子文件存储与项目 CRUD
├── path-safety.ts               # 路径与 ID 安全
├── task-store.ts                # 任务创建、领取、迁移和回填
├── asset-store.ts               # 上传、版本、验收和删除
├── script-generator.ts          # 本地脚本和 OpenAI 兼容脚本生成
├── export-service.ts            # ZIP/JSON/CSV 导入导出
├── runtime-checks.ts            # FFmpeg/Codex/Remotion/HyperFrames 检查
├── api-client.ts                # 浏览器 API 客户端
└── errors.ts                    # 统一错误结构
worker/
├── index.ts                     # 队列循环和并发控制
├── execute-task.ts              # 执行器路由
└── executors/                   # Codex、GPT Image、Remotion、HyperFrames
remotion/
├── Root.tsx
└── StoryboardComposition.tsx
tests/
├── lib/
├── api/
└── ui/
e2e/storyboard.spec.ts
```

---

### Task 1: 基础工程、契约与安全文件存储

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `vitest.setup.ts`
- Create: `app/layout.tsx`, `app/globals.css`, `app/page.tsx`
- Create: `lib/contracts.ts`, `lib/errors.ts`, `lib/path-safety.ts`, `lib/project-store.ts`
- Test: `tests/lib/path-safety.test.ts`, `tests/lib/project-store.test.ts`

**Interfaces:**
- Produces: `ProjectSchema`, `ShotSchema`, `AssetVersionSchema`, `GenerationTaskSchema` and inferred types.
- Produces: `listProjects(): Promise<Project[]>`, `getProject(id): Promise<Project>`, `createProject(input): Promise<Project>`, `updateProject(id, updater): Promise<Project>`, `deleteProject(id): Promise<void>`.

- [ ] **Step 1: 写路径与项目存储失败测试**

```ts
expect(safeId('../x')).toThrowError('INVALID_ID')
const project = await createProject({ title: '测试', brief: '主题', aspectRatio: '9:16', shotCount: 4 })
expect((await getProject(project.id)).shots).toHaveLength(4)
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm vitest run tests/lib/path-safety.test.ts tests/lib/project-store.test.ts`
Expected: FAIL because modules do not exist.

- [ ] **Step 3: 实现 schema、安全路径和原子 JSON 存储**

```ts
export async function atomicWriteJson(path: string, value: unknown) {
  const temporary = `${path}.${process.pid}.tmp`
  await writeFile(temporary, JSON.stringify(value, null, 2), 'utf8')
  await rename(temporary, path)
}
```

- [ ] **Step 4: 运行测试与类型检查**

Run: `pnpm vitest run tests/lib/path-safety.test.ts tests/lib/project-store.test.ts && pnpm typecheck`
Expected: PASS and zero TypeScript errors.

- [ ] **Step 5: 提交**

```bash
git add package.json tsconfig.json next.config.ts vitest.config.ts vitest.setup.ts app lib tests
git commit -m "feat: add local project store and contracts"
```

### Task 2: 项目 API 与项目首页

**Files:**
- Create: `app/api/projects/route.ts`, `app/api/projects/[projectId]/route.ts`, `app/api/projects/[projectId]/duplicate/route.ts`
- Create: `lib/api-client.ts`
- Create: `components/ui/Button.tsx`, `components/ui/Dialog.tsx`, `components/ui/Toast.tsx`
- Create: `components/projects/ProjectCard.tsx`, `components/projects/ProjectCreateDialog.tsx`, `components/projects/ProjectLibrary.tsx`
- Modify: `app/page.tsx`, `app/globals.css`
- Test: `tests/api/projects.test.ts`, `tests/ui/project-library.test.tsx`

**Interfaces:**
- Consumes: project store CRUD from Task 1.
- Produces: JSON API with `{ data }` success and `{ error: { code, message, details, retryable } }` failure.
- Produces: project search, sort, create, rename, duplicate and delete UI.

- [ ] **Step 1: 写项目 API 与界面失败测试**

```ts
expect((await POST(request)).status).toBe(201)
render(<ProjectLibrary initialProjects={projects} />)
expect(screen.getByText('视频分镜项目')).toBeVisible()
```

- [ ] **Step 2: 运行测试确认失败**

Run: `pnpm vitest run tests/api/projects.test.ts tests/ui/project-library.test.tsx`
Expected: FAIL because routes and components do not exist.

- [ ] **Step 3: 实现 API、项目卡片与创建弹窗**

```ts
const result = ProjectCreateInputSchema.safeParse(await request.json())
if (!result.success) return apiError('INVALID_INPUT', '项目参数不完整', 400, result.error.flatten())
return NextResponse.json({ data: await createProject(result.data) }, { status: 201 })
```

- [ ] **Step 4: 验证**

Run: `pnpm vitest run tests/api/projects.test.ts tests/ui/project-library.test.tsx && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: 提交**

```bash
git add app components lib tests
git commit -m "feat: add storyboard project library"
```

### Task 3: 分镜表、自动保存与 DESIGN.md

**Files:**
- Create: `app/projects/[projectId]/page.tsx`
- Create: `app/api/projects/[projectId]/shots/route.ts`, `app/api/projects/[projectId]/design/route.ts`
- Create: `components/storyboard/StoryboardEditor.tsx`, `StoryboardToolbar.tsx`, `ShotTable.tsx`, `ShotRow.tsx`, `DesignDialog.tsx`
- Modify: `lib/project-store.ts`, `lib/api-client.ts`, `app/globals.css`
- Test: `tests/lib/project-store-shots.test.ts`, `tests/ui/storyboard-editor.test.tsx`

**Interfaces:**
- Produces: `addShot`, `patchShot`, `duplicateShot`, `deleteShot`, `moveShot` store operations.
- Produces: debounced `saveProject(projectId, patch)` and DESIGN.md read/write.

- [ ] **Step 1: 写镜头操作和表格失败测试**

```ts
await moveShot(project.id, shotId, 0)
expect((await getProject(project.id)).shots[0].id).toBe(shotId)
render(<StoryboardEditor initialProject={project} />)
expect(screen.getByRole('columnheader', { name: '台词文案' })).toBeVisible()
```

- [ ] **Step 2: 运行失败测试**

Run: `pnpm vitest run tests/lib/project-store-shots.test.ts tests/ui/storyboard-editor.test.tsx`
Expected: FAIL.

- [ ] **Step 3: 实现镜头 CRUD、表格和 DESIGN.md**

```ts
const saveLater = useMemo(() => debounce((patch: ProjectPatch) => api.patchProject(id, patch), 450), [id])
```

- [ ] **Step 4: 验证自动保存、顺序与总时长**

Run: `pnpm vitest run tests/lib/project-store-shots.test.ts tests/ui/storyboard-editor.test.tsx && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: 提交**

```bash
git add app components lib tests
git commit -m "feat: add editable storyboard workspace"
```

### Task 4: 本地素材、版本预览与验收

**Files:**
- Create: `lib/asset-store.ts`
- Create: `app/api/projects/[projectId]/shots/[shotId]/upload/route.ts`
- Create: `app/api/projects/[projectId]/assets/[assetId]/route.ts`
- Create: `components/assets/AssetCell.tsx`, `AssetPreviewDialog.tsx`, `AssetVersionRail.tsx`
- Modify: `lib/contracts.ts`, `components/storyboard/ShotRow.tsx`, `next.config.ts`
- Test: `tests/lib/asset-store.test.ts`, `tests/api/assets.test.ts`, `tests/ui/asset-preview.test.tsx`

**Interfaces:**
- Produces: `saveUploadedAsset`, `addAssetVersion`, `setActiveAsset`, `reviewAsset`, `deleteAssetVersion`.
- Produces: safe media streaming with content type, range support for video and no path exposure.

- [ ] **Step 1: 写上传与版本失败测试**

```ts
const asset = await saveUploadedAsset(project.id, shot.id, pngFile)
expect((await getProject(project.id)).shots[0].activeAssetId).toBe(asset.id)
await reviewAsset(project.id, shot.id, asset.id, 'rejected', '人物不一致')
expect(assetAfter.reviewNote).toBe('人物不一致')
```

- [ ] **Step 2: 运行失败测试**

Run: `pnpm vitest run tests/lib/asset-store.test.ts tests/api/assets.test.ts tests/ui/asset-preview.test.tsx`
Expected: FAIL.

- [ ] **Step 3: 实现上传、媒体流、版本切换和验收弹窗**

```ts
if (status === 'rejected' && !note.trim()) throw new AppError('REVIEW_NOTE_REQUIRED', '驳回时必须填写原因')
```

- [ ] **Step 4: 验证**

Run: `pnpm vitest run tests/lib/asset-store.test.ts tests/api/assets.test.ts tests/ui/asset-preview.test.tsx && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: 提交**

```bash
git add app components lib tests next.config.ts
git commit -m "feat: add local asset versions and review"
```

### Task 5: 任务队列、Codex 协议与任务抽屉

**Files:**
- Create: `lib/task-store.ts`
- Create: `app/api/projects/[projectId]/tasks/route.ts`, `app/api/projects/[projectId]/tasks/[taskId]/route.ts`
- Create: `components/tasks/TaskDrawer.tsx`, `TaskStatus.tsx`
- Create: `worker/index.ts`, `worker/execute-task.ts`, `worker/executors/codex.ts`
- Create: `docs/CODEX_TASK_PROTOCOL.md`
- Modify: `components/storyboard/StoryboardEditor.tsx`, `components/storyboard/ShotRow.tsx`, `package.json`
- Test: `tests/lib/task-store.test.ts`, `tests/api/tasks.test.ts`, `tests/ui/task-drawer.test.tsx`

**Interfaces:**
- Produces: `createTask`, `claimTask`, `completeTask`, `failTask`, `cancelTask`, `retryTask`, `reconcileCompletedTasks`.
- Produces: task JSON containing only project-relative paths and a strict `output.asset` result contract.

- [ ] **Step 1: 写去重、原子领取和回填失败测试**

```ts
const first = await createTask(project.id, shot.id)
await expect(createTask(project.id, shot.id)).rejects.toMatchObject({ code: 'TASK_ALREADY_PENDING' })
expect((await claimTask(first.id)).status).toBe('running')
```

- [ ] **Step 2: 运行失败测试**

Run: `pnpm vitest run tests/lib/task-store.test.ts tests/api/tasks.test.ts tests/ui/task-drawer.test.tsx`
Expected: FAIL.

- [ ] **Step 3: 实现队列目录迁移、结果回填和任务界面**

```ts
await rename(pendingPath(task.id), runningPath(task.id))
return GenerationTaskSchema.parse(await readJson(runningPath(task.id)))
```

- [ ] **Step 4: 验证**

Run: `pnpm vitest run tests/lib/task-store.test.ts tests/api/tasks.test.ts tests/ui/task-drawer.test.tsx && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: 提交**

```bash
git add app components lib worker docs package.json tests
git commit -m "feat: add Codex generation task queue"
```

### Task 6: 脚本生成、服务配置与图片执行器

**Files:**
- Create: `lib/script-generator.ts`, `lib/settings-store.ts`, `lib/runtime-checks.ts`
- Create: `app/api/projects/[projectId]/script/generate/route.ts`
- Create: `app/api/settings/route.ts`, `app/api/settings/check/route.ts`
- Create: `components/settings/SettingsDialog.tsx`, `components/storyboard/ScriptGenerateDialog.tsx`
- Create: `worker/executors/gpt-image.ts`
- Modify: `worker/execute-task.ts`, `lib/contracts.ts`, `app/page.tsx`, `package.json`
- Test: `tests/lib/script-generator.test.ts`, `tests/lib/settings-store.test.ts`, `tests/worker/gpt-image.test.ts`

**Interfaces:**
- Produces: `generateStoryboard(input, provider): Promise<Shot[]>` with schema-normalized output and local deterministic fallback.
- Produces: `checkRuntimes(): Promise<RuntimeReport>`.
- Produces: GPT Image executor that stores decoded/downloaded image locally and returns asset metadata.

- [ ] **Step 1: 写脚本规范化、密钥过滤和图片执行器失败测试**

```ts
expect(normalizeGeneratedShots(raw, 4)).toHaveLength(4)
expect(await readPublicSettings()).not.toHaveProperty('apiKey')
expect((await executeGptImage(task, fakeFetch)).asset.relativePath).toMatch(/^assets\//)
```

- [ ] **Step 2: 运行失败测试**

Run: `pnpm vitest run tests/lib/script-generator.test.ts tests/lib/settings-store.test.ts tests/worker/gpt-image.test.ts`
Expected: FAIL.

- [ ] **Step 3: 实现本地/远程脚本生成、设置和 GPT Image**

```ts
const response = await fetch(`${baseUrl}/images/generations`, { method: 'POST', headers, body: JSON.stringify(request) })
if (!response.ok) throw new AppError('IMAGE_PROVIDER_ERROR', await safeProviderMessage(response), true)
```

- [ ] **Step 4: 验证**

Run: `pnpm vitest run tests/lib/script-generator.test.ts tests/lib/settings-store.test.ts tests/worker/gpt-image.test.ts && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: 提交**

```bash
git add app components lib worker package.json tests
git commit -m "feat: add script and image generation adapters"
```

### Task 7: Remotion、HyperFrames、导入导出与最终合成

**Files:**
- Create: `remotion/Root.tsx`, `remotion/StoryboardComposition.tsx`, `remotion.config.ts`
- Create: `worker/executors/remotion.ts`, `worker/executors/hyperframes.ts`
- Create: `lib/export-service.ts`, `lib/render-service.ts`
- Create: `app/api/projects/[projectId]/export/route.ts`, `app/api/import/route.ts`, `app/api/projects/[projectId]/render/route.ts`
- Create: `components/projects/ImportProjectButton.tsx`, `components/storyboard/ExportMenu.tsx`, `components/storyboard/RenderDialog.tsx`
- Modify: `worker/execute-task.ts`, `package.json`, `components/storyboard/StoryboardToolbar.tsx`
- Test: `tests/worker/remotion.test.ts`, `tests/worker/hyperframes.test.ts`, `tests/lib/export-service.test.ts`, `tests/lib/render-service.test.ts`

**Interfaces:**
- Produces: executor commands as argument arrays, never shell-concatenated strings.
- Produces: project archive manifest version `1.0` and conflict-safe import.
- Produces: final render task containing ordered shots and active asset paths.

- [ ] **Step 1: 写命令、导出和时间线失败测试**

```ts
expect(buildHyperframesCommand(workspace)).toEqual(['hyperframes', 'render', workspace, '--output', output])
expect((await importProject(await exportProject(id))).id).not.toBe(id)
expect(buildTimeline(project).durationSec).toBe(project.shots.reduce((n, s) => n + s.durationSec, 0))
```

- [ ] **Step 2: 运行失败测试**

Run: `pnpm vitest run tests/worker/remotion.test.ts tests/worker/hyperframes.test.ts tests/lib/export-service.test.ts tests/lib/render-service.test.ts`
Expected: FAIL.

- [ ] **Step 3: 实现渲染适配器、归档和最终时间线**

```ts
const child = spawn(command[0], command.slice(1), { cwd: workspace, shell: false, stdio: ['ignore', 'pipe', 'pipe'] })
```

- [ ] **Step 4: 验证**

Run: `pnpm vitest run tests/worker/remotion.test.ts tests/worker/hyperframes.test.ts tests/lib/export-service.test.ts tests/lib/render-service.test.ts && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: 提交**

```bash
git add app components lib worker remotion package.json tests
git commit -m "feat: add rendering and project portability"
```

### Task 8: 完整回归、响应式验收与使用文档

**Files:**
- Create: `playwright.config.ts`, `e2e/storyboard.spec.ts`, `README.md`
- Create: `docs/2026-07-17-Codex分镜台完整功能设计/Codex分镜台验证记录.md`
- Modify: UI/CSS files only where screenshots expose defects.

**Interfaces:**
- Consumes: all prior tasks.
- Produces: reproducible start commands, sample project flow and verified desktop/mobile screenshots.

- [ ] **Step 1: 写端到端闭环测试**

```ts
await page.getByRole('button', { name: '新建项目' }).click()
await page.getByLabel('主题').fill('忙碌不等于产出')
await page.getByRole('button', { name: '创建项目' }).click()
await expect(page.getByRole('columnheader', { name: '台词文案' })).toBeVisible()
```

- [ ] **Step 2: 运行全部自动测试**

Run: `pnpm test && pnpm typecheck && pnpm build`
Expected: all tests pass, no type errors, production build succeeds.

- [ ] **Step 3: 启动服务并运行 Playwright**

Run: `pnpm dev`
Run: `pnpm playwright test`
Expected: desktop and mobile project creation, table editing, upload, task creation and review pass.

- [ ] **Step 4: 截图检查与像素检查**

Run: `pnpm playwright test e2e/storyboard.spec.ts --project=chromium`
Expected: screenshots are nonblank; no incoherent overlap; fixed columns and buttons keep stable dimensions.

- [ ] **Step 5: 写验证记录和 README**

验证记录必须包含“现象、原因、处理、验证、后续”，并记录实际命令与结果。README 只保留安装、启动、任务协议、外部运行时和数据目录说明。

- [ ] **Step 6: 最终提交**

```bash
git add README.md playwright.config.ts e2e docs app components lib worker remotion tests
git commit -m "test: verify complete storyboard workflow"
```
