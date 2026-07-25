# 故障排查

遇到问题时先做三件事：看 `pnpm dev` 终端输出（`app` 前缀是应用日志，`worker` 前缀是任务日志）；打开设置页运行环境检查（FFmpeg、Remotion、HyperFrames、Codex CLI、服务连通性）；确认 `.storyboard-data/` 目录存在且可写。以下按问题分类给出症状、原因与解决步骤。

## 问题索引

| 问题 | 章节 |
| --- | --- |
| 端口 3107 被占用，应用启动失败 | 1 |
| FFmpeg 未安装或不在 PATH | 2 |
| Remotion 渲染失败：找不到 Chrome | 3 |
| HyperFrames 任务失败：CLI 缺失 | 4 |
| API Key 无效、连接超时 | 5 |
| 任务一直停在「执行中」 | 6 |
| 素材生成完成但界面不显示 | 7 |
| 导入项目 ZIP 失败 | 8 |

## 1. 端口 3107 被占用

**症状**：`pnpm dev` 启动时报错 `EADDRINUSE: address already in use :::3107`，或浏览器打开 `http://localhost:3107` 显示的是别的应用。

**原因**：上一次的开发进程没有退干净，或其他程序占用了 3107 端口。应用端口在 `package.json` 的 `dev:app` 与 `start` 脚本中固定为 3107。

**解决步骤**：

1. 找到占用端口的进程：

```powershell
netstat -ano | findstr :3107
```

2. 记下最后一列的 PID，确认并结束该进程：

```powershell
Get-Process -Id <PID>
Stop-Process -Id <PID>
```

3. 重新运行 `pnpm dev`。
4. 如果必须临时换端口，可以分别手动启动两个进程：`pnpm exec next dev -p 3108` 与 `pnpm worker`（Worker 不依赖端口，只读写数据目录）。

## 2. FFmpeg 未安装

**症状**：设置页环境检查中 FFmpeg 显示不可用；涉及视频处理的任务失败，错误信息包含 `ffmpeg` 不是内部或外部命令。

**原因**：本机没有安装 FFmpeg，或安装后没有加入 PATH。

**解决步骤**：

1. 用 winget 安装：

```powershell
winget install Gyan.FFmpeg
```

2. 关闭并重新打开终端（让 PATH 生效），验证：

```powershell
ffmpeg -version
```

3. 重启 `pnpm dev`，在设置页重新运行环境检查确认可用。

## 3. Remotion 渲染失败：找不到 Chrome

**症状**：`remotion` 执行器任务失败，Worker 日志或任务错误信息提示找不到浏览器、无法启动浏览器，或渲染进程直接退出。

**原因**：Remotion 渲染需要本机 Chrome。Windows 上默认使用 `C:\Program Files\Google\Chrome\Application\chrome.exe`；如果 Chrome 安装在其他位置（如用户目录）或未安装，就会失败。

**解决步骤**：

1. 确认 Chrome 已安装，找到 `chrome.exe` 的实际路径。常见位置：`C:\Program Files\Google\Chrome\Application\chrome.exe` 或 `C:\Users\<用户名>\AppData\Local\Google\Chrome\Application\chrome.exe`。
2. 通过环境变量 `REMOTION_BROWSER_EXECUTABLE` 指定路径后再启动：

```powershell
$env:REMOTION_BROWSER_EXECUTABLE = "C:\Users\<用户名>\AppData\Local\Google\Chrome\Application\chrome.exe"
pnpm dev
```

3. 验证 Remotion 能列出组合：

```powershell
pnpm exec remotion compositions remotion/index.ts --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

4. 在界面重试失败的任务。

## 4. HyperFrames CLI 缺失

**症状**：`hyperframes` 执行器任务失败，错误信息包含 `hyperframes` 不是内部或外部命令；设置页环境检查显示未找到 HyperFrames CLI。

**原因**：HyperFrames 不随本项目安装，需要单独安装 CLI 并保证命令可用。

**解决步骤**：

1. 按 HyperFrames 官方说明安装 CLI，然后在新终端验证：

```powershell
hyperframes --version
```

2. 如果命令不叫 `hyperframes` 或不在 PATH，用环境变量 `HYPERFRAMES_COMMAND` 指定完整命令后重启：

```powershell
$env:HYPERFRAMES_COMMAND = "npx hyperframes"
pnpm dev
```

3. 在设置页重新运行环境检查，确认可用后重试任务。
4. 临时替代方案：把镜头的生成方式改为 `remotion` 或手动上传素材，不阻塞生产。

## 5. API Key 无效或连接超时

**症状**：设置页连接测试失败（提示服务返回 401、404 或连接失败）；脚本生成报「脚本生成失败：文本服务返回 …」；GPT Image 任务失败并提示未配置图片服务 API Key 或图片服务返回错误状态码。

**原因**：API Key 错误、服务地址不对（缺少或多了路径前缀）、模型名不存在、网络不通或需要代理、服务响应超过超时时间（连接测试 12 秒）。

**解决步骤**：

1. 在设置页核对三项：服务地址（OpenAI 兼容格式，通常以 `/v1` 结尾）、模型名、API Key，保存后点连接测试。连接测试请求的是 `<服务地址>/models`。
2. 返回 401：Key 无效或过期，重新生成 Key。返回 404：服务地址路径不对，检查是否漏了 `/v1` 或多了尾部路径。
3. 超时或连接失败：检查网络与代理设置；自建或中转服务确认防火墙放行。
4. 也可以用环境变量提供 Key（优先级高于界面保存的值）：`TEXT_API_KEY`、`IMAGE_API_KEY`、`VIDEO_API_KEY`，设置后重启 `pnpm dev`。
5. 完全不配置 Key 时，新建项目会使用本地模板脚本，手动上传、Codex 队列、Remotion、HyperFrames 渲染不受影响。

## 6. 任务一直停在「执行中」

**症状**：任务抽屉里某个任务长时间停留在执行中，没有进度变化；对应的任务 JSON 文件停留在 `tasks/running/` 目录。

**原因**：执行任务的进程异常退出（Worker 被强杀、断电、Codex 代理会话中断），任务文件留在了 `running/` 目录，没有走到完成或失败分支。执行器本身有超时保护（渲染类 20 分钟），超时会正常转入失败，所以「永远卡住」几乎都是进程级中断造成的。

**解决步骤**：

1. 先重启 Worker（重启 `pnpm dev` 即可）。Worker 对遗留 running 任务的自动回收能力正在增强中；重启后新任务不受遗留任务影响。
2. 如果任务仍显示执行中，在任务抽屉里取消该任务（执行中的任务允许取消），再重新生成。
3. 手工兜底：打开 `.storyboard-data/projects/<项目ID>/tasks/running/`，把对应的 `<任务ID>.json` 移动到同级 `failed/` 目录，并把文件内的 `"status"` 改为 `"failed"`、补一个 `"error"` 说明；回到界面对该任务点重试。
4. 反复卡住时检查 Worker 终端日志，确认是哪个执行器在中断，再对照第 3、4 节排查对应运行时。

## 7. 素材生成完成但界面不显示

**症状**：任务显示已完成，但镜头的素材预览是空的，或预览报错无法加载。

**原因**：绝大多数是 `output.relativePath` 指向的文件不存在或路径写错。素材必须位于项目目录内，路径校验（`resolveInside`）会拒绝项目目录之外的路径；Codex 手工回填时写错相对路径、用了绝对路径或反斜杠开头的路径都会失败。

**解决步骤**：

1. 打开 `.storyboard-data/projects/<项目ID>/tasks/completed/<任务ID>.json`，查看 `output.relativePath`。
2. 确认文件确实存在于 `.storyboard-data/projects/<项目ID>/<relativePath>`。标准位置是 `assets/<镜头ID>/<文件名>`。
3. 路径规范：必须是项目目录内的相对路径，使用正斜杠 `/` 分隔（CLI 的 `complete` 命令会自动把反斜杠转成正斜杠），不能包含 `..`，不能是绝对路径。
4. 检查 `mimeType` 与文件实际类型一致（如 `image/png`、`video/mp4`），类型不符会导致预览组件无法渲染。
5. 文件在而界面没刷新时，刷新页面；工作台读取完成任务时会把素材自动回填为镜头新版本。
6. 素材显示比例与项目不一致的提示不影响使用，是项目中途改过画面比例的正常提醒。

## 8. 导入项目 ZIP 失败

**症状**：首页导入 ZIP 时报错，提示压缩包缺少 `project/project.json`，或导入后项目为空、报数据校验错误。

**原因**：导入只接受本工作台导出的 ZIP 结构：压缩包根部有 `manifest.json`，项目内容全部位于 `project/` 前缀之下，且 `project/project.json` 必须通过 schema 校验（含 `version: "1.0"` 等字段）。手工打包目录层级不对、压缩了项目文件夹本身（多了一层目录）、或 `project.json` 被手工改坏，都会失败。

**解决步骤**：

1. 优先使用工作台导出的 ZIP 原件导入，不要解压后重新压缩。
2. 手工构造时确保结构如下：

```text
导入包.zip
├── manifest.json
└── project/
    ├── project.json
    ├── DESIGN.md
    ├── assets/...
    └── tasks/...
```

3. 报 schema 校验错误时，检查 `project/project.json` 是不是合法 JSON、`version` 是否为 `"1.0"`、必填字段是否齐全（可对照 `lib/contracts.ts` 的 `ProjectSchema`）。
4. 导入永远创建新项目（新 ID，标题带「导入」后缀），不会覆盖现有项目；同一个包可以放心多次导入。
5. 含 `..` 等越界路径的条目会被静默跳过，如果导入后缺素材，检查包内路径是否规范。
