#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { closeSync, existsSync, mkdirSync, openSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const BASE = (process.env.STORYBOARD_BASE || 'http://localhost:3107').replace(/\/$/, '')
const PLUGIN_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

function isWorkbenchRoot(candidate) {
  if (!candidate) return false
  const packagePath = path.join(candidate, 'package.json')
  const serverPath = path.join(candidate, 'scripts', 'mcp-server.mjs')
  if (!existsSync(packagePath) || !existsSync(serverPath)) return false
  try {
    return JSON.parse(readFileSync(packagePath, 'utf8')).name === 'codex-storyboard-workbench'
  } catch {
    return false
  }
}

function resolveWorkbenchRoot() {
  const candidates = [
    process.env.STORYBOARD_WORKBENCH_ROOT,
    path.resolve(PLUGIN_ROOT, '..', '..'),
    process.cwd(),
  ]
  const root = candidates.find(isWorkbenchRoot)
  if (!root) {
    throw new Error(
      '找不到新版分镜台目录。请把 STORYBOARD_WORKBENCH_ROOT 指向包含 package.json 和 scripts/mcp-server.mjs 的项目根目录。',
    )
  }
  return root
}

async function isReady() {
  try {
    const response = await fetch(`${BASE}/api/projects`, { signal: AbortSignal.timeout(2_000) })
    return response.ok
  } catch {
    return false
  }
}

function startWorkbench(root) {
  const logDir = path.join(root, '.storyboard-data', 'logs')
  mkdirSync(logDir, { recursive: true })
  const logFd = openSync(path.join(logDir, 'plugin-launch.log'), 'a')
  const isWindows = process.platform === 'win32'
  const command = isWindows ? (process.env.ComSpec || 'cmd.exe') : 'pnpm'
  const args = isWindows ? ['/d', '/s', '/c', 'pnpm dev'] : ['dev']
  const child = spawn(command, args, {
    cwd: root,
    detached: true,
    windowsHide: true,
    stdio: ['ignore', logFd, logFd],
  })
  child.unref()
  closeSync(logFd)
  console.error(`[codex-storyboard] 正在启动新版工作台（pid ${child.pid}）`)
}

async function ensureWorkbench(root) {
  if (await isReady()) return
  startWorkbench(root)
  const deadline = Date.now() + 90_000
  while (Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 500))
    if (await isReady()) return
  }
  throw new Error(`新版分镜台未能在 90 秒内启动：${BASE}。日志见 .storyboard-data/logs/plugin-launch.log。`)
}

try {
  const root = resolveWorkbenchRoot()
  await ensureWorkbench(root)
  process.env.STORYBOARD_BASE = BASE
  await import(pathToFileURL(path.join(root, 'scripts', 'mcp-server.mjs')).href)
} catch (error) {
  console.error(`[codex-storyboard] ${error instanceof Error ? error.message : String(error)}`)
  process.exitCode = 1
}
