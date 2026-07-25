/**
 * BGM 节拍网格纯函数模块——「强节奏科普片」音乐卡点的地基（L0：只算网格，不碰音频）。
 * 方法论来源：05video-shotcraft参考/references/music-beat-sync.md——
 * 真实 BPM 与相位由 librosa beat_track + 最小二乘等距网格拟合测得（不要相信 tempo 标量，
 * 实测偏差可达 2%+：129.2 vs 真值 131.97），本模块消费拟合产物（bpm + phaseMs），
 * 把「拍号」变成毫秒/帧号，把「节拍事件时间」吸附到最近拍点。
 *
 * 用法约定（与本项目配音驱动体系的关系）：
 * - 配音仍是主时间轴；BGM 卡点只在「已选定强节奏 BGM」的片子里启用（未选曲不强行卡拍）
 * - 时间线用拍号写、不用裸帧号写：换曲/换段落时改 bpm/phaseMs 两个常量全片重排
 * - 渲后回测闭环（ffmpeg 抽音轨重测网格 → 对比设计切点）：切点误差 ≤3 帧合格、≤1.5 帧理想
 * - 变速曲需分段拟合（各段各自 bpm/phaseMs），本模块的一套参数只描述一个等速段
 */

/** 拍间隔毫秒：60000 / bpm */
export function beatIntervalMs(bpm: number): number {
  if (!Number.isFinite(bpm) || bpm <= 0) throw new Error(`非法 BPM：${bpm}（必须为正有限数）`)
  return 60000 / bpm
}

/**
 * 拍号 → 毫秒（文档 beatT 的毫秒版）：t(n) = phaseMs + n * 60000/bpm。
 * n 可为小数：半拍 n=0.5、四分之一拍 n=0.25（加速段的收敛逼近，如 [48, 49.5, 50.5, 51, 51.25]）。
 */
export function beatTMs(n: number, bpm: number, phaseMs = 0): number {
  if (!Number.isFinite(n)) throw new Error(`非法拍号：${n}`)
  if (!Number.isFinite(phaseMs)) throw new Error(`非法相位偏移：${phaseMs}`)
  return phaseMs + n * beatIntervalMs(bpm)
}

/**
 * 拍号 → 帧号（文档 beatF 的直译）：beatF(n) = round(beatT(n) * fps)。
 * 镜头边界/动效关键帧/SFX 钉帧全部用它表达，与画面共用同一事实源，永不错位。
 */
export function beatF(n: number, bpm: number, fps: number, phaseMs = 0): number {
  if (!Number.isFinite(fps) || fps <= 0) throw new Error(`非法帧率：${fps}（必须为正有限数）`)
  return Math.round((beatTMs(n, bpm, phaseMs) / 1000) * fps)
}

/**
 * 生成 [0, durationMs] 闭区间内的拍点时间数组（升序，毫秒，保留小数不取整）。
 * - phaseMs 为第 0 拍的位置（librosa 拟合的 t0）；t0 之前不产拍点（第一个检测拍之前没有可卡的鼓点）
 * - phaseMs 为负（BGM 掐头使用）时，从区间内第一个非负拍点开始
 * - subdivision 每拍细分数（默认 1 只出整拍；2 = 半拍网格，供加速段阶梯卡点）
 * - 每个拍点用乘法直接计算（t = phaseMs + k * step），无浮点累计误差
 */
export function beatTimesMs(bpm: number, phaseMs: number, durationMs: number, subdivision = 1): number[] {
  if (!Number.isFinite(phaseMs)) throw new Error(`非法相位偏移：${phaseMs}`)
  if (!Number.isFinite(durationMs) || durationMs < 0) throw new Error(`非法时长：${durationMs}（必须 ≥0）`)
  if (!Number.isInteger(subdivision) || subdivision < 1) throw new Error(`非法细分数：${subdivision}（必须为正整数）`)
  const step = beatIntervalMs(bpm) / subdivision
  // 第一个「时间 ≥0 且拍号 ≥0」的细分拍序号；-1e-9 防浮点表示让恰在 0 点的拍被 ceil 跳过
  const kStart = Math.max(0, Math.ceil(-phaseMs / step - 1e-9))
  const times: number[] = []
  for (let k = kStart; ; k += 1) {
    const t = phaseMs + k * step
    if (t > durationMs) break
    if (t >= 0) times.push(t)
  }
  return times
}

/**
 * 把事件时间吸附到网格中最近的拍点：|事件 − 拍点| ≤ toleranceMs 时返回该拍点时间，超容差原样返回。
 * - grid 是 beatTimesMs 的产物（升序数组）；空网格原样返回
 * - 与前后两拍等距且都在容差内时取较早一拍（与节拍体系「宁早勿晚」同一哲学）
 * - 返回拍点原始值（可能带小数）；写回 BeatEvent.atMs 前由调用方取整
 */
export function snapToBeat(timeMs: number, grid: readonly number[], toleranceMs: number): number {
  if (!grid.length) return timeMs
  // 二分找第一个 ≥ timeMs 的拍点，候选即它与它的前一个
  let lo = 0
  let hi = grid.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (grid[mid] < timeMs) lo = mid + 1
    else hi = mid
  }
  const after = lo < grid.length ? grid[lo] : undefined
  const before = lo > 0 ? grid[lo - 1] : undefined
  let nearest: number | undefined
  if (before === undefined) nearest = after
  else if (after === undefined) nearest = before
  else nearest = timeMs - before <= after - timeMs ? before : after
  if (nearest === undefined) return timeMs
  return Math.abs(nearest - timeMs) <= toleranceMs ? nearest : timeMs
}
