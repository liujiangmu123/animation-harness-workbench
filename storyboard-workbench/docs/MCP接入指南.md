# MCP 接入指南：让 Claude / Cursor / codex 直接操作分镜台

> 本软件自带一个 MCP（Model Context Protocol）server：`scripts/mcp-server.mjs`。
> 把它配到任何支持 MCP 的 AI 客户端后，AI 就能直接"看见并调用"分镜台的核心功能——
> 一句"帮我建一个关于黑洞的项目并生成脚本"，AI 会自动完成建项目 → 生成脚本 → 汇报流水线进度。

---

## 一、工作原理（30 秒版）

```
AI 客户端（Claude Desktop / Cursor / codex CLI）
   │  stdio（JSON-RPC，客户端自动拉起子进程）
   ▼
scripts/mcp-server.mjs   ←—— 薄壳网关，只做转发，不碰数据文件
   │  HTTP
   ▼
分镜台 dev server（http://localhost:3107，需先启动）
```

**两个前提：**

1. 分镜台已启动：项目目录里跑 `pnpm dev`（默认端口 3107）。没启动时 AI 调工具会收到明确的报错提示，不会静默失败。
2. 机器上有 Node.js（本项目要求 ≥ 20，实测 v24 正常）。

MCP server 本身不用手动启动——AI 客户端读到配置后会自己把它拉起来。Codex 插件模式还会在 3107 未运行时自动执行 `pnpm dev`；手动调试可以跑 `pnpm mcp`。

**端口不是 3107 时**（比如用 `next dev -p 3200` 起的），用环境变量 `STORYBOARD_BASE` 告诉 MCP server 去哪找 API，见下方各客户端配置里的 `env` 字段；也可以在 `args` 里加一个 `--base=http://localhost:3200`。

---

## 二、Codex 插件（推荐）

仓库自带 `plugins/codex-storyboard/`，把 MCP、项目管理 Skill、素材任务 Skill 和新版启动器组成一个入口。安装后在 Codex 中直接输入：

```text
@codex-storyboard 打开 Codex 分镜台。
@codex-storyboard 创建一个 9:16 的科普分镜项目并生成脚本。
@codex-storyboard 领取一个素材任务，生成并回填。
```

本地开发安装：

```powershell
cd "E:\Axinjihua\02动画项目\05动画Harness工作台\storyboard-workbench"
codex plugin marketplace add .
```

然后在 Codex 插件页面启用 `codex-storyboard`，新建任务以加载 Skills 和 MCP。插件启动器会从插件所在位置自动找到工作台；只有插件与工作台分开存放时，才需要设置可选的 `STORYBOARD_WORKBENCH_ROOT`。

插件只包装当前新版：数据仍在 `.storyboard-data/`，服务仍是 3107，不会恢复旧版 43218 或旧数据目录。

---

## 三、独立 MCP 客户端配置

以下示例都用本项目当前绝对路径 `E:\Axinjihua\02动画项目\05动画Harness工作台\storyboard-workbench`。项目挪了位置记得同步改。

### 1. Claude Desktop

配置文件位置（Windows）：`%APPDATA%\Claude\claude_desktop_config.json`
（也可从界面进：设置 → Developer → Edit Config）

```json
{
  "mcpServers": {
    "storyboard": {
      "command": "node",
      "args": ["E:\\Axinjihua\\02动画项目\\05动画Harness工作台\\storyboard-workbench\\scripts\\mcp-server.mjs"],
      "env": {
        "STORYBOARD_BASE": "http://localhost:3107"
      }
    }
  }
}
```

改完**完全退出并重启** Claude Desktop（配置不热加载）。成功后对话输入框附近的工具图标里能看到 `storyboard` 的 14 个工具。

### 2. Cursor

项目级配置：`.cursor\mcp.json`（放在你希望启用的工程根目录）；全局配置：`%USERPROFILE%\.cursor\mcp.json`。格式与 Claude Desktop 相同：

```json
{
  "mcpServers": {
    "storyboard": {
      "command": "node",
      "args": ["E:\\Axinjihua\\02动画项目\\05动画Harness工作台\\storyboard-workbench\\scripts\\mcp-server.mjs"],
      "env": {
        "STORYBOARD_BASE": "http://localhost:3107"
      }
    }
  }
}
```

保存后到 设置 → MCP 查看：绿点 = 连接成功；红点 = 命令错误或路径不对。Cursor 对活跃工具总数有约 40 个的实用上限，工具太多时建议只启用需要的 server。

### 3. codex CLI

配置文件：`%USERPROFILE%\.codex\config.toml`（注意是 **TOML** 不是 JSON）：

```toml
[mcp_servers.storyboard]
command = "node"
args = ["E:\\Axinjihua\\02动画项目\\05动画Harness工作台\\storyboard-workbench\\scripts\\mcp-server.mjs"]

[mcp_servers.storyboard.env]
STORYBOARD_BASE = "http://localhost:3107"
```

保存后新开一个 codex 会话即可。也可以用命令行添加：`codex mcp add storyboard -- node "E:\Axinjihua\02动画项目\05动画Harness工作台\storyboard-workbench\scripts\mcp-server.mjs"`。

### 其他客户端（Windsurf / Claude Code / VS Code Copilot…）

绝大多数客户端接受与 Claude Desktop 相同的 JSON 块，只是文件位置不同：

| 客户端 | 配置文件 | 顶层键 |
| --- | --- | --- |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` | `mcpServers` |
| Claude Code | 项目根 `.mcp.json`（或 `claude mcp add` 命令） | `mcpServers` |
| VS Code Copilot | `.vscode/mcp.json` | `servers`（注意键名不同） |

---

## 四、可用工具清单

| 工具 | 类型 | 输入要点 | 用途 |
| --- | --- | --- | --- |
| `open_storyboard` | 只读 | `projectId` 可选 | 确认工作台可用，返回首页或指定项目地址 |
| `list_projects` | 只读 | 无参数 | 列出全部项目（id/标题/状态/镜头数），通常是对话第一步 |
| `get_project` | 只读 | `projectId` | 单项目详情：每个镜头的脚本摘要、配音/节拍/画面进展 |
| `get_pipeline_status` | 只读 | `projectId` | 七阶段（脚本→配音→节拍→元素→画面→渲染→合成）完成度 + 下一步建议 |
| `list_tasks` | 只读 | `projectId`/`status`/`executor` 均可选 | 列出 Codex/custom 素材任务队列 |
| `get_task` | 只读 | `projectId`、`taskId` | 读取任务完整快照：台词、画面、角色、风格、运动、配音、节拍与驳回原因 |
| `claim_next_task` | 写入 | `executor` 可选 | 原子领取一个待处理任务，并返回完整任务 JSON |
| `complete_task` | 写入 | 项目/任务 id、相对路径、MIME、字节数 | 完成任务并把生成文件作为新素材版本回填 |
| `fail_task` | 写入 | `projectId`、`taskId`、`error` | 报告生成失败并保存可执行原因，供界面重试 |
| `create_project` | 写入 | `title` 必填；`brief`/`aspectRatio`/`shotCount`/`styleId`/`generateScript` 可选 | 新建项目，默认同步生成脚本（1~3 分钟） |
| `generate_script` | 写入 | `projectId` 必填；`mode`(general/science)/`theme`/`shotCount`/`replace`/`audience`/`misconceptions` 可选 | 为已有项目生成/重写分镜脚本；替换前自动备份 |
| `list_styles` | 只读 | `keyword` 可选 | 查风格库，拿 styleId 给建项目/换风格用 |
| `extract_style` | 写入 | `imagePath` 或 `imageUrl` 二选一；`confirm` 可选 | 参考图 → 视觉模型分析 → 风格预设入库 |
| `search_sfx` | 只读 | `keyword`/`tag` 均可选 | 按关键词或事件标签（whoosh/pop/impact…）搜音效库 |

**刻意不提供的操作**：删除项目、清空回收站等破坏性端点没有暴露成工具。AI 无法通过 MCP 误删你的项目；确要删除请在软件界面操作（软删除进回收站，可恢复）。设计理由详见 `docs/research/2026-07-20-MCP-server调研与实现.md`。

任务回填有目录守门：单镜素材只能写入 `assets/<shotId>/`，整片任务只能写入 `renders/`；旧素材不会被覆盖。

---

## 五、典型对话流示例

**用户对 AI 说**："帮我建一个关于黑洞的科普项目并生成脚本，竖屏的，然后告诉我接下来该干嘛。"

AI 的调用序列大致是：

1. `create_project`，参数 `{ "title": "黑洞是什么", "brief": "面向大众的黑洞科普：形成、事件视界、常见误解", "aspectRatio": "9:16", "generateScript": false }`
   → 返回新项目 id（如 `project_xxx`）
2. `generate_script`，参数 `{ "projectId": "project_xxx", "mode": "science", "audience": "general", "misconceptions": ["黑洞是宇宙吸尘器，会主动吸走一切"] }`
   → 科普模式生成 6 镜脚本（也可以在第 1 步直接 `generateScript: true` 一步到位，走通用模式）
3. `get_pipeline_status`，参数 `{ "projectId": "project_xxx" }`
   → 返回"✅ 脚本 6/6，⬜ 配音 0/6……当前卡点：配音阶段"，AI 据此告诉你下一步去生成 TTS 配音

其他常见指令：

- "看看我现在有哪些项目、各自进展到哪了" → `list_projects` + 逐个 `get_pipeline_status`
- "用这张图的风格建个项目"（给出图片路径）→ `extract_style` → `create_project`（带上返回的 styleId）
- "找几个适合转场的嗖嗖音效" → `search_sfx`，参数 `{ "tag": "whoosh" }`
- "领取素材任务并生成" → `list_tasks` → `claim_next_task` → 按任务全文生成文件 → `complete_task`；无法生成时调用 `fail_task`

---

## 六、故障排查

| 症状 | 原因与解法 |
| --- | --- |
| 工具返回"无法连接分镜台 dev server" | 软件没启动。项目目录跑 `pnpm dev`；若端口不是 3107，改配置里的 `STORYBOARD_BASE` |
| 客户端里根本看不到 storyboard server | ① 配置文件路径/JSON 语法错（注意 Windows 路径要 `\\` 转义）；② 改完没重启客户端；③ `node` 不在 PATH——把 `command` 换成 node.exe 的绝对路径（`where.exe node` 查） |
| Cursor 里红点 | 点开看报错。最常见是脚本路径写错（项目目录含中文，务必整段复制）或 node 版本过老（需 ≥ 20，`node --version` 自查） |
| `create_project` / `generate_script` 超时 | AI 生成脚本要 1~3 分钟；MCP server 侧超时设了 10 分钟，一般够。若客户端自身超时更短（部分客户端 60s），改用两步：`generateScript: false` 建项目 + 单独 `generate_script`；仍超时则去软件界面看结果——请求已发出，超时不代表生成失败，可用 `get_project` 复查 |
| `extract_style` 报"文本服务未配置" | 软件的视觉分析依赖文本服务：在软件界面 设置 → 文本服务 填 baseUrl/模型/API Key（模型需支持图片输入） |
| `extract_style` 报图片过大 | 压缩到 2MB 以内再试（base64 后 4MB 是硬上限） |
| 手动调试 server | 项目目录跑 `pnpm mcp`（stdio 模式，等待 JSON-RPC 输入属正常现象，Ctrl+C 退出）；或用官方检查器 `npx @modelcontextprotocol/inspector node scripts/mcp-server.mjs` 开网页界面点选工具测试 |
| 日志去哪看 | MCP server 的日志走 stderr，各客户端的 MCP 日志面板可见（Cursor：Output → MCP Logs；Claude Desktop：`%APPDATA%\Claude\logs\`） |

---

## 七、版本与协议说明

- 依赖 `@modelcontextprotocol/sdk` **v1.29.0**（2026-03 发布的 v1 稳定线）。SDK v2（`@modelcontextprotocol/server`）随 2026-07-28 新规范同步发稳定版，目前仍是 beta；等生态客户端跟进后再迁移，迁移点已记录在调研报告里。
- 传输用 **stdio**：本地单用户场景的标准选择，凭操作系统进程边界隔离，无需鉴权配置，所有主流客户端最优先支持。
