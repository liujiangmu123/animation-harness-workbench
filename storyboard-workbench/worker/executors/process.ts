import { spawn, type ChildProcess } from 'node:child_process'
import path from 'node:path'

const MAX_STREAM_BYTES = 1024 * 1024
const ERROR_TAIL_CHARS = 3000

/** 环形尾部缓冲:只保留最近 limit 字节,防止长输出撑爆内存 */
class TailBuffer {
  private chunks: Buffer[] = []
  private total = 0
  private dropped = 0

  constructor(private readonly limit: number) {}

  push(data: unknown) {
    const chunk = Buffer.isBuffer(data) ? data : Buffer.from(String(data))
    this.chunks.push(chunk)
    this.total += chunk.length
    while (this.total > this.limit && this.chunks.length > 0) {
      const head = this.chunks[0]
      const excess = this.total - this.limit
      if (head.length <= excess) {
        this.chunks.shift()
        this.total -= head.length
        this.dropped += head.length
      } else {
        this.chunks[0] = head.subarray(excess)
        this.total -= excess
        this.dropped += excess
      }
    }
  }

  toString() {
    const text = Buffer.concat(this.chunks, this.total).toString('utf8')
    return this.dropped > 0 ? `…(前 ${this.dropped} 字节已截断)\n${text}` : text
  }
}

/**
 * 终止整个进程树:Windows 上 child.kill() 杀不掉孙进程(如 cmd.exe 包装的 CLI 再起的渲染进程),
 * 改用 taskkill /T /F;非 Windows 直接 SIGKILL。
 */
function killTree(child: ChildProcess) {
  const pid = child.pid
  if (pid && process.platform === 'win32') {
    const taskkill = process.env.SystemRoot
      ? path.join(process.env.SystemRoot, 'System32', 'taskkill.exe')
      : 'taskkill'
    try {
      const killer = spawn(taskkill, ['/pid', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true, shell: false })
      killer.on('error', () => { try { child.kill() } catch { /* 已退出 */ } })
      return
    } catch {
      // taskkill 不可用时退回普通 kill
    }
  }
  try { child.kill('SIGKILL') } catch { /* 已退出 */ }
}

export type SpawnCheckedOptions = {
  /** 优雅停机时取消在途子进程 */
  signal?: AbortSignal
}

export function spawnChecked(
  command: string,
  args: string[],
  cwd: string,
  timeoutMs = 10 * 60_000,
  options: SpawnCheckedOptions = {},
): Promise<string> {
  const { signal } = options
  const commandLine = [command, ...args].join(' ').slice(0, 500)
  return new Promise((resolve, reject) => {
    if (signal?.aborted) { reject(new Error(`子进程已取消(未启动)。命令:${commandLine}`)); return }
    const startedAt = Date.now()
    // 不 detach:保持默认进程组,由 taskkill /T 负责整树终止
    const child = spawn(command, args, { cwd, shell: false, windowsHide: true, env: process.env })
    const stdout = new TailBuffer(MAX_STREAM_BYTES)
    const stderr = new TailBuffer(MAX_STREAM_BYTES)
    let settled = false

    const describe = () => {
      const tail = (stderr.toString() || stdout.toString()).slice(-ERROR_TAIL_CHARS)
      return `命令:${commandLine}\n耗时:${Date.now() - startedAt}ms${tail ? `\n输出尾部:\n${tail}` : ''}`
    }
    const settle = (action: () => void) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
      action()
    }
    const onAbort = () => {
      killTree(child)
      settle(() => reject(new Error(`子进程已取消(优雅停机)。${describe()}`)))
    }
    const timer = setTimeout(() => {
      killTree(child)
      settle(() => reject(new Error(`执行超时(限制 ${timeoutMs}ms)。${describe()}`)))
    }, timeoutMs)
    signal?.addEventListener('abort', onAbort, { once: true })

    child.stdout?.on('data', (data) => stdout.push(data))
    child.stderr?.on('data', (data) => stderr.push(data))
    child.on('error', (error) => settle(() => reject(new Error(`子进程启动失败:${error.message}。命令:${commandLine}`))))
    child.on('close', (code) => {
      if (code === 0) settle(() => resolve(stdout.toString()))
      else settle(() => reject(new Error(`退出码 ${code}。${describe()}`)))
    })
  })
}
