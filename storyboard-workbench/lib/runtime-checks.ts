import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, rm, statfs, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

export type CheckStatus = 'ok' | 'warn' | 'fail'

export type CheckItem = {
  id: string
  name: string
  status: CheckStatus
  detail: string
  /** 给非技术用户的中文修复指引（含具体命令或下载链接），warn/fail 时展示 */
  fix?: string
}

export type CheckSummary = { ok: number; warn: number; fail: number }
export type CheckReport = { items: CheckItem[]; summary: CheckSummary }

export type ProviderCheckConfig = { baseUrl: string; model: string; apiKey: string }

export type EnvironmentCheckOptions = {
  text?: ProviderCheckConfig
  image?: ProviderCheckConfig
  /** 覆盖数据目录（测试用），默认与 lib/project-store.ts 的 DATA_ROOT 一致 */
  dataDir?: string
}

// 与 lib/project-store.ts 的 DATA_ROOT 计算逻辑保持一致（此处不 import，避免把项目存储层拖进体检模块）
function resolveDataRoot() {
  return process.env.STORYBOARD_DATA_ROOT
    ? path.resolve(process.env.STORYBOARD_DATA_ROOT)
    : path.join(process.cwd(), '.storyboard-data')
}

function firstLine(text: string) {
  return text.split(/\r?\n/).map((line) => line.trim()).find(Boolean) ?? ''
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error)
}

type CommandOutcome = { ok: boolean; output: string; timedOut: boolean; message: string }

/** 带超时的子进程封装：execFile + AbortSignal.timeout。
 *  Windows 下经 cmd.exe 执行（npm 全局命令多为 .cmd 垫片，直接 execFile 会拿不到），其余平台经 /bin/sh。 */
export function execWithTimeout(commandLine: string, timeoutMs = 10_000): Promise<CommandOutcome> {
  return new Promise((resolve) => {
    const isWindows = process.platform === 'win32'
    const file = isWindows ? process.env.ComSpec || 'cmd.exe' : '/bin/sh'
    const args = isWindows ? ['/d', '/s', '/c', commandLine] : ['-c', commandLine]
    const signal = AbortSignal.timeout(timeoutMs)
    try {
      execFile(file, args, { windowsHide: true, signal, encoding: 'utf8', maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
        const output = `${stdout ?? ''}\n${stderr ?? ''}`.trim()
        if (!error) return resolve({ ok: true, output, timedOut: false, message: '' })
        resolve({ ok: false, output, timedOut: signal.aborted, message: error.message })
      })
    } catch (caught) {
      resolve({ ok: false, output: '', timedOut: false, message: errorMessage(caught) })
    }
  })
}

export async function checkCommand(options: {
  id: string
  name: string
  commandLine: string
  fix: string
  timeoutMs?: number
  optional?: boolean
}): Promise<CheckItem> {
  const { id, name, commandLine, fix, timeoutMs = 10_000, optional = false } = options
  const result = await execWithTimeout(commandLine, timeoutMs)
  if (result.ok) {
    const version = firstLine(result.output)
    return { id, name, status: 'ok', detail: version ? `已安装：${version}` : '已安装，可正常调用' }
  }
  if (result.timedOut) {
    return { id, name, status: 'fail', detail: `检查超时：命令在 ${Math.round(timeoutMs / 1000)} 秒内没有响应`, fix }
  }
  const hint = firstLine(result.output) || result.message || '命令不存在或无法执行'
  return { id, name, status: 'fail', detail: optional ? `未检测到（可选能力）：${hint}` : `未检测到：${hint}`, fix }
}

export function evaluateNodeVersion(version = process.versions.node): CheckItem {
  const id = 'node-version'
  const name = 'Node.js 运行环境'
  const fix =
    '前往 https://nodejs.org/zh-cn 下载 Node.js 22（LTS）的 Windows 安装包，双击安装（一路“下一步”即可），完成后重启本应用。'
  const major = Number.parseInt(version.split('.')[0] ?? '', 10)
  if (Number.isNaN(major)) return { id, name, status: 'fail', detail: `无法识别 Node 版本号：${version}`, fix }
  if (major >= 22) return { id, name, status: 'ok', detail: `当前版本 v${version}，满足要求（建议 22 及以上）` }
  if (major >= 20) return { id, name, status: 'warn', detail: `当前版本 v${version}，可以运行，但建议升级到 22（LTS）以获得完整支持`, fix }
  return { id, name, status: 'fail', detail: `当前版本 v${version}，低于支持范围（至少需要 20，建议 22）`, fix }
}

const CHROME_FIX =
  '到 https://www.google.com/chrome/ 下载并安装 Google Chrome（视频渲染需要它）；如果 Chrome 装在了别的位置，请把环境变量 REMOTION_BROWSER_EXECUTABLE 设置为 chrome.exe 的完整路径（例如 D:\\Chrome\\chrome.exe），设置后重启本应用。'

function chromeCandidates(): string[] {
  if (process.platform === 'win32') {
    return [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'Google\\Chrome\\Application\\chrome.exe') : '',
    ].filter(Boolean)
  }
  if (process.platform === 'darwin') return ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  return ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser']
}

export function checkChrome(): CheckItem {
  const id = 'chrome'
  const name = 'Chrome 浏览器（视频渲染）'
  const envPath = process.env.REMOTION_BROWSER_EXECUTABLE?.trim()
  if (envPath) {
    if (existsSync(envPath)) return { id, name, status: 'ok', detail: `使用环境变量 REMOTION_BROWSER_EXECUTABLE 指定的浏览器：${envPath}` }
    return {
      id,
      name,
      status: 'fail',
      detail: `环境变量 REMOTION_BROWSER_EXECUTABLE 指向的文件不存在：${envPath}`,
      fix: `请修正该环境变量（当前值指向不存在的文件），或删除它后重新安装 Chrome。${CHROME_FIX}`,
    }
  }
  const found = chromeCandidates().find((candidate) => existsSync(candidate))
  if (found) return { id, name, status: 'ok', detail: `已找到 Chrome：${found}` }
  return { id, name, status: 'fail', detail: '未找到 Chrome 可执行文件（默认安装路径下不存在）', fix: CHROME_FIX }
}

export function checkRemotionCli(): CheckItem {
  const id = 'remotion-cli'
  const name = 'Remotion 渲染引擎'
  try {
    const requireFromHere = createRequire(import.meta.url)
    const pkg = requireFromHere('@remotion/cli/package.json') as { version: string }
    return { id, name, status: 'ok', detail: `@remotion/cli v${pkg.version} 已安装` }
  } catch {
    return {
      id,
      name,
      status: 'fail',
      detail: '未找到 @remotion/cli 依赖（动效镜头渲染需要它）',
      fix: '在项目文件夹打开 PowerShell，运行 pnpm install 重新安装依赖，完成后重启本应用。',
    }
  }
}

export async function checkDataDirWritable(dir = resolveDataRoot()): Promise<CheckItem> {
  const id = 'data-dir'
  const name = '数据目录读写'
  const probe = path.join(dir, `.write-check-${process.pid}-${Date.now()}.tmp`)
  try {
    await mkdir(dir, { recursive: true })
    await writeFile(probe, 'ok', 'utf8')
    await rm(probe, { force: true })
    return { id, name, status: 'ok', detail: `数据目录可正常写入：${dir}` }
  } catch (error) {
    return {
      id,
      name,
      status: 'fail',
      detail: `数据目录无法写入（${errorMessage(error)}）：${dir}`,
      fix: '请检查该文件夹是否被杀毒软件拦截、是否只读或磁盘已满；可尝试用管理员身份启动本应用，或设置环境变量 STORYBOARD_DATA_ROOT 指向另一个可写的文件夹。',
    }
  }
}

export async function checkDiskSpace(dir = resolveDataRoot()): Promise<CheckItem> {
  const id = 'disk-space'
  const name = '磁盘剩余空间'
  const fix =
    '数据盘空间不足会导致生成和渲染失败：请清空回收站、删除大文件或卸载不用的软件腾出空间；也可以把环境变量 STORYBOARD_DATA_ROOT 指向剩余空间更大的磁盘。'
  try {
    await mkdir(dir, { recursive: true })
    const stats = await statfs(dir)
    const freeBytes = stats.bavail * stats.bsize
    const freeGb = freeBytes / 1024 ** 3
    const text = `${freeGb >= 10 ? freeGb.toFixed(0) : freeGb.toFixed(1)} GB`
    if (freeGb < 1) return { id, name, status: 'fail', detail: `数据盘仅剩 ${text}（少于 1 GB），随时可能写入失败`, fix }
    if (freeGb < 5) return { id, name, status: 'warn', detail: `数据盘剩余 ${text}（少于 5 GB），生成视频时可能不够用`, fix }
    return { id, name, status: 'ok', detail: `数据盘剩余 ${text}，空间充足` }
  } catch (error) {
    return {
      id,
      name,
      status: 'warn',
      detail: `无法检测磁盘剩余空间（${errorMessage(error)}）`,
      fix: '可打开“此电脑”手动查看数据盘剩余空间，确保至少留出 5 GB。',
    }
  }
}

function trimBaseUrl(baseUrl: string) {
  return baseUrl.replace(/\/+$/, '')
}

export async function checkTextApi(config?: Partial<ProviderCheckConfig>): Promise<CheckItem> {
  const id = 'text-api'
  const name = '文本生成 API'
  if (!config?.apiKey) {
    return {
      id,
      name,
      status: 'warn',
      detail: '未配置 API Key（可选）：不影响手动编辑，但无法自动生成脚本',
      fix: '如需自动生成脚本：切换到“服务配置”页，在“文本模型”里填写服务地址与 API Key，保存后重新体检。',
    }
  }
  if (!config.baseUrl) {
    return {
      id,
      name,
      status: 'fail',
      detail: '已配置 API Key，但服务地址为空',
      fix: '在“服务配置 → 文本模型 → 服务地址”里填写完整网址（通常以 /v1 结尾，例如 https://api.openai.com/v1），保存后重新体检。',
    }
  }
  const model = config.model || 'gpt-4.1-mini'
  const startedAt = Date.now()
  try {
    const response = await fetch(`${trimBaseUrl(config.baseUrl)}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
      body: JSON.stringify({ model, messages: [{ role: 'user', content: 'ping' }], max_tokens: 1 }),
      signal: AbortSignal.timeout(15_000),
    })
    const latency = Date.now() - startedAt
    if (response.ok) return { id, name, status: 'ok', detail: `连接成功，延迟 ${latency} 毫秒（模型 ${model}）` }
    if (response.status === 401 || response.status === 403) {
      return {
        id,
        name,
        status: 'fail',
        detail: `密钥无效或没有权限（HTTP ${response.status}）`,
        fix: '请到服务商控制台重新生成 API Key，粘贴到“服务配置 → 文本模型 → API Key”并保存；同时确认账号余额充足。',
      }
    }
    if (response.status === 400 || response.status === 404 || response.status === 422) {
      return {
        id,
        name,
        status: 'warn',
        detail: `服务可以连通（延迟 ${latency} 毫秒），但测试请求被拒绝（HTTP ${response.status}）`,
        fix: '请核对“默认模型”名称是否写对，服务地址是否需要以 /v1 结尾；改完保存后重新体检。',
      }
    }
    return {
      id,
      name,
      status: 'fail',
      detail: `服务返回错误（HTTP ${response.status}）`,
      fix: '请检查：1）服务地址是否完整（通常以 /v1 结尾）；2）服务商当前是否正常运行；稍后可再体检一次。',
    }
  } catch (error) {
    const isTimeout = error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')
    if (isTimeout) {
      return {
        id,
        name,
        status: 'fail',
        detail: '连接超时（15 秒无响应）',
        fix: '请检查网络连接与服务地址是否正确；如果直连 OpenAI 官方地址，通常需要配置网络代理，或改用 OpenAI 兼容的中转地址。',
      }
    }
    return {
      id,
      name,
      status: 'fail',
      detail: `无法连接：${errorMessage(error)}`,
      fix: '请检查：1）服务地址是否为完整网址（例如 https://api.openai.com/v1）；2）本机网络是否可以访问该地址；3）防火墙或代理设置是否拦截了请求。',
    }
  }
}

export function checkImageApiConfig(config?: Partial<ProviderCheckConfig>): CheckItem {
  const id = 'image-api'
  const name = '图片生成 API'
  const configureFix = '如需自动生成图片素材：在“服务配置 → 图片模型”里填写服务地址与 API Key，保存后重新体检。'
  if (!config?.apiKey) {
    return { id, name, status: 'warn', detail: '未配置 API Key（可选）：不影响手动上传素材，但无法自动生成图片', fix: configureFix }
  }
  if (!config.baseUrl) {
    return { id, name, status: 'fail', detail: '已配置 API Key，但服务地址为空', fix: configureFix }
  }
  try {
    const url = new URL(config.baseUrl)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('协议不是 http/https')
    return {
      id,
      name,
      status: 'warn',
      detail: `已配置，未实测（地址 ${url.host}）：为避免产生图片生成费用，体检不发送真实请求`,
      fix: '确认地址和模型名无误即可。首次使用时，先给单个镜头生成一张图片，就能验证配置是否可用。',
    }
  } catch {
    return {
      id,
      name,
      status: 'fail',
      detail: `服务地址格式不正确：${config.baseUrl}`,
      fix: '服务地址需要是完整网址，例如 https://api.openai.com/v1；请在“服务配置 → 图片模型”里修改后保存。',
    }
  }
}

/** 已退役/宣布退役的图像模型与建议后继。
 *  据 OpenAI deprecations 页(https://developers.openai.com/api/docs/deprecations,检索 2026-07-21):
 *  2026-06-02 通告 gpt-image-1.5/gpt-image-1-mini/chatgpt-image-latest 于 2026-12-01 退役,
 *  官方推荐替代统一为现役旗舰 gpt-image-2。 */
export const RETIRED_IMAGE_MODELS: Record<string, { retirement: string; successor: string }> = {
  'gpt-image-1': { retirement: '将于 2026-10-23 退役', successor: 'gpt-image-2' },
  'gpt-image-1.5': { retirement: '将于 2026-12-01 退役', successor: 'gpt-image-2' },
  'gpt-image-1-mini': { retirement: '将于 2026-12-01 退役', successor: 'gpt-image-2' },
  'chatgpt-image-latest': { retirement: '将于 2026-12-01 退役', successor: 'gpt-image-2' },
  'dall-e-3': { retirement: '已于 2026-05-12 移除', successor: 'gpt-image-2' },
  'dall-e-2': { retirement: '已于 2026-05-12 移除', successor: 'gpt-image-2' },
}

/** 图片模型退役检查:命中退役名单时 warn 并给出迁移指引(defaults 已迁,存量 settings.json 需用户手动改) */
export function checkImageModelLifecycle(config?: Partial<ProviderCheckConfig>): CheckItem {
  const id = 'image-model-lifecycle'
  const name = '图片模型退役状态'
  const model = config?.model?.trim() ?? ''
  if (!model) return { id, name, status: 'ok', detail: '未配置图片模型，跳过退役检查' }
  const retired = RETIRED_IMAGE_MODELS[model]
  if (!retired) return { id, name, status: 'ok', detail: `当前图片模型 ${model} 不在已退役名单中` }
  return {
    id,
    name,
    status: 'warn',
    detail: `当前图片模型 ${model} ${retired.retirement}，退役后图片生成会直接报错`,
    fix: `请打开“服务配置 → 图片模型”，把默认模型改为 ${retired.successor}（OpenAI 官方推荐替代）后保存；新安装的用户已默认使用 ${retired.successor}，仅历史配置需要手动迁移。`,
  }
}

export function summarize(items: CheckItem[]): CheckSummary {
  const summary: CheckSummary = { ok: 0, warn: 0, fail: 0 }
  for (const item of items) summary[item.status] += 1
  return summary
}

const FFMPEG_FIX =
  '方式一：打开 PowerShell，运行 winget install Gyan.FFmpeg，装完后注销并重新登录（让 PATH 生效）；方式二：到 https://ffmpeg.org/download.html 下载 Windows 完整包，解压后把其中 bin 文件夹的路径加入系统环境变量 PATH。完成后重启本应用。'

export async function runEnvironmentChecks(options: EnvironmentCheckOptions = {}): Promise<CheckReport> {
  const dataDir = options.dataDir ?? resolveDataRoot()
  const hyperframesBase = process.env.HYPERFRAMES_COMMAND?.trim() || 'hyperframes'
  const tasks: Array<{ id: string; name: string; run: () => CheckItem | Promise<CheckItem> }> = [
    { id: 'node-version', name: 'Node.js 运行环境', run: () => evaluateNodeVersion() },
    {
      id: 'ffmpeg',
      name: 'FFmpeg 视频处理',
      run: () => checkCommand({ id: 'ffmpeg', name: 'FFmpeg 视频处理', commandLine: 'ffmpeg -version', fix: FFMPEG_FIX }),
    },
    {
      id: 'ffprobe',
      name: 'FFprobe 媒体信息',
      run: () => checkCommand({ id: 'ffprobe', name: 'FFprobe 媒体信息', commandLine: 'ffprobe -version', fix: `FFprobe 随 FFmpeg 一起安装。${FFMPEG_FIX}` }),
    },
    { id: 'chrome', name: 'Chrome 浏览器（视频渲染）', run: () => checkChrome() },
    { id: 'remotion-cli', name: 'Remotion 渲染引擎', run: () => checkRemotionCli() },
    {
      id: 'hyperframes-cli',
      name: 'HyperFrames 动效工具（可选）',
      run: () =>
        checkCommand({
          id: 'hyperframes-cli',
          name: 'HyperFrames 动效工具（可选）',
          commandLine: `${hyperframesBase} --version`,
          optional: true,
          fix: '这是可选能力：只有选择 HyperFrames 方式生成动效镜头时才需要，缺少它不影响其他功能。需要时在 PowerShell 运行 npm install -g hyperframes 安装；若你的命令名不同，可设置环境变量 HYPERFRAMES_COMMAND 指定。',
        }),
    },
    {
      id: 'codex-cli',
      name: 'Codex CLI（可选）',
      run: () =>
        checkCommand({
          id: 'codex-cli',
          name: 'Codex CLI（可选）',
          commandLine: 'codex --version',
          optional: true,
          fix: '这是可选能力：只有选择 Codex 方式生成镜头素材时才需要，缺少它不影响其他功能。需要时在 PowerShell 运行 npm install -g @openai/codex 安装，然后运行 codex login 完成登录。',
        }),
    },
    { id: 'data-dir', name: '数据目录读写', run: () => checkDataDirWritable(dataDir) },
    { id: 'disk-space', name: '磁盘剩余空间', run: () => checkDiskSpace(dataDir) },
    { id: 'text-api', name: '文本生成 API', run: () => checkTextApi(options.text) },
    { id: 'image-api', name: '图片生成 API', run: () => checkImageApiConfig(options.image) },
    { id: 'image-model-lifecycle', name: '图片模型退役状态', run: () => checkImageModelLifecycle(options.image) },
  ]
  const settled = await Promise.allSettled(tasks.map(async (task) => task.run()))
  const items = settled.map((result, index) => {
    if (result.status === 'fulfilled') return result.value
    return {
      id: tasks[index].id,
      name: tasks[index].name,
      status: 'fail' as const,
      detail: `检查过程出现异常：${errorMessage(result.reason)}`,
      fix: '请点击“开始体检”重试一次；若持续出现，重启本应用后再试。',
    }
  })
  return { items, summary: summarize(items) }
}
