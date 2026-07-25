'use client'

import { useEffect, useState } from 'react'
import { Activity, CircleCheck, CircleX, HardDrive, LoaderCircle, Save, TriangleAlert } from 'lucide-react'
import type { PublicSettings } from '@/lib/contracts'
import type { DataDoctorLevel, DataDoctorReport } from '@/lib/data-doctor'
import type { CheckReport, CheckStatus } from '@/lib/runtime-checks'
import { api } from '@/lib/api-client'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import '@/app/styles/settings.css'

type ProviderKind = 'text' | 'image' | 'video'
type Editable = PublicSettings & {
  text: PublicSettings['text'] & { apiKey?: string }
  image: PublicSettings['image'] & { apiKey?: string }
  video: PublicSettings['video'] & { apiKey?: string }
  speech: PublicSettings['speech'] & { apiKey?: string }
}

const PROVIDER_LABEL: Record<ProviderKind, string> = { text: '文本模型', image: '图片模型', video: '视频模型' }

const PROVIDER_PRESETS: Record<ProviderKind, Array<{ label: string; baseUrl: string; model: string }>> = {
  text: [
    { label: 'OpenAI 官方', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4.1-mini' },
    { label: 'OpenAI 兼容中转（示例）', baseUrl: 'https://api.example-proxy.com/v1', model: 'gpt-4.1-mini' },
  ],
  // 图片预设指向现役旗舰 gpt-image-2：gpt-image-1 将于 2026-10-23 退役，gpt-image-1.5 也已宣布 2026-12-01 退役
  // （OpenAI deprecations 页 2026-06-02 通告，两者官方推荐替代均为 gpt-image-2）
  image: [
    { label: 'OpenAI 官方', baseUrl: 'https://api.openai.com/v1', model: 'gpt-image-2' },
    { label: 'OpenAI 兼容中转（示例）', baseUrl: 'https://api.example-proxy.com/v1', model: 'gpt-image-2' },
  ],
  video: [{ label: 'OpenAI 兼容中转（示例）', baseUrl: 'https://api.example-proxy.com/v1', model: 'sora-2' }],
}

/** 预设行下的小字提醒（只在有生命周期风险的服务类型下显示，保持克制） */
const PROVIDER_PRESET_HINTS: Partial<Record<ProviderKind, string>> = {
  image: 'gpt-image-1 将于 2026-10-23 退役（gpt-image-1.5 随后于 2026-12-01 退役），历史配置请迁移至 gpt-image-2。',
  video: 'OpenAI 官方 sora-2 与 Videos API 将于 2026-09-24 下线，此预设仅适用于仍在转售的兼容中转。',
}

const STATUS_TEXT: Record<CheckStatus, string> = { ok: '正常', warn: '提醒', fail: '需处理' }

const DOCTOR_LEVEL_TEXT: Record<DataDoctorLevel, string> = { ok: '正常', warn: '提醒', bad: '需处理' }
/** 数据体检 level → 环境体检既有三色样式修饰符(bad 沿用 fail 的红色系,不另造一套) */
const DOCTOR_LEVEL_CLASS: Record<DataDoctorLevel, CheckStatus> = { ok: 'ok', warn: 'warn', bad: 'fail' }

const formatMb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`

function StatusIcon({ status }: { status: CheckStatus }) {
  if (status === 'ok') return <CircleCheck size={17} className="settings-check__icon settings-check__icon--ok" aria-hidden />
  if (status === 'warn') return <TriangleAlert size={17} className="settings-check__icon settings-check__icon--warn" aria-hidden />
  return <CircleX size={17} className="settings-check__icon settings-check__icon--fail" aria-hidden />
}

export function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [settings, setSettings] = useState<Editable | null>(null)
  const [loadError, setLoadError] = useState('')
  const [status, setStatus] = useState('')
  const [tab, setTab] = useState<'services' | 'health'>('services')
  const [checking, setChecking] = useState(false)
  const [healthError, setHealthError] = useState('')
  const [report, setReport] = useState<CheckReport | null>(null)
  const [doctorRunning, setDoctorRunning] = useState(false)
  const [doctorError, setDoctorError] = useState('')
  const [doctorReport, setDoctorReport] = useState<DataDoctorReport | null>(null)

  useEffect(() => {
    if (!open) return
    setStatus('')
    setLoadError('')
    api.getSettings().then((value) => setSettings(value as Editable)).catch((error) => setLoadError(error.message))
  }, [open])

  if (!settings) {
    return (
      <Dialog open={open} title="设置与环境体检" onClose={onClose}>
        <div className="form-stack">{loadError ? <p className="form-error">读取设置失败：{loadError}</p> : '读取设置中……'}</div>
      </Dialog>
    )
  }

  const updateProvider = (kind: ProviderKind, patch: Record<string, string>) =>
    setSettings((current) => (current ? { ...current, [kind]: { ...current[kind], ...patch } } : current))
  const updateSpeech = (patch: Record<string, string>) =>
    setSettings((current) => (current ? { ...current, speech: { ...current.speech, ...patch } } : current))
  const updateDefaults = (patch: Partial<PublicSettings['defaults']>) =>
    setSettings((current) => (current ? { ...current, defaults: { ...current.defaults, ...patch } } : current))

  const save = async () => {
    try {
      setStatus('保存中……')
      setSettings((await api.saveSettings(settings)) as Editable)
      setStatus('设置已保存')
    } catch (error) {
      setStatus(error instanceof Error ? `保存失败：${error.message}` : '保存失败')
    }
  }

  const runCheck = async () => {
    setChecking(true)
    setHealthError('')
    try {
      setReport((await api.checkSettings({})) as CheckReport)
    } catch (error) {
      setHealthError(error instanceof Error ? error.message : '体检失败，请重试')
    } finally {
      setChecking(false)
    }
  }

  const runDoctor = async () => {
    setDoctorRunning(true)
    setDoctorError('')
    try {
      const response = await fetch('/api/data-doctor')
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: { message?: string } }
        throw new Error(body.error?.message || `请求失败 (${response.status})`)
      }
      const body = (await response.json()) as { data: DataDoctorReport }
      setDoctorReport(body.data)
    } catch (error) {
      setDoctorError(error instanceof Error ? error.message : '扫描失败，请重试')
    } finally {
      setDoctorRunning(false)
    }
  }

  return (
    <Dialog open={open} title="设置与环境体检" onClose={onClose} wide>
      <div className="settings-shell">
        <div className="settings-tabs" role="tablist" aria-label="设置分区">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'services'}
            className={`settings-tabs__tab ${tab === 'services' ? 'settings-tabs__tab--active' : ''}`}
            onClick={() => setTab('services')}
          >
            服务配置
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'health'}
            className={`settings-tabs__tab ${tab === 'health' ? 'settings-tabs__tab--active' : ''}`}
            onClick={() => setTab('health')}
          >
            环境体检
          </button>
        </div>

        {tab === 'services' ? (
          <section className="settings-panel" role="tabpanel" aria-label="服务配置">
            {(['text', 'image', 'video'] as const).map((kind) => (
              <div className="provider-section" key={kind}>
                <h3>
                  {PROVIDER_LABEL[kind]}
                  <span>{settings[kind].apiKeyConfigured ? '已配置密钥' : '未配置密钥'}</span>
                </h3>
                <div className="settings-presets">
                  <span className="settings-presets__label">常用预设：</span>
                  {PROVIDER_PRESETS[kind].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className="settings-presets__button"
                      onClick={() => updateProvider(kind, { baseUrl: preset.baseUrl, model: preset.model })}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                {PROVIDER_PRESET_HINTS[kind] && (
                  <p className="settings-hint settings-presets__hint">{PROVIDER_PRESET_HINTS[kind]}</p>
                )}
                <div className="form-grid">
                  <label>
                    服务地址
                    <input
                      value={settings[kind].baseUrl}
                      placeholder="https://api.openai.com/v1"
                      onChange={(e) => updateProvider(kind, { baseUrl: e.target.value })}
                    />
                  </label>
                  <label>
                    默认模型
                    <input value={settings[kind].model} onChange={(e) => updateProvider(kind, { model: e.target.value })} />
                  </label>
                </div>
                <label>
                  API Key
                  <input
                    type="password"
                    autoComplete="off"
                    value={settings[kind].apiKey || ''}
                    onChange={(e) => updateProvider(kind, { apiKey: e.target.value })}
                    placeholder={settings[kind].apiKeyConfigured ? '已配置（留空保持不变）' : '未配置，请粘贴 API Key（sk-…）'}
                  />
                </label>
              </div>
            ))}

            <div className="provider-section">
              <h3>
                语音服务（TTS 与对齐）
                <span>{settings.speech.apiKeyConfigured ? '已配置密钥' : '未配置密钥'}</span>
              </h3>
              <p className="settings-hint" style={{ margin: '0 0 12px' }}>
                负责镜头配音（TTS）与词级时间戳对齐（转写）。留空服务地址时自动复用文本服务的地址与 Key；对齐失败会回退为估算时间戳。
              </p>
              <div className="form-grid">
                <label>
                  服务地址
                  <input
                    value={settings.speech.baseUrl}
                    placeholder="留空则复用文本服务地址"
                    onChange={(e) => updateSpeech({ baseUrl: e.target.value })}
                  />
                </label>
                <label>
                  TTS 模型
                  <input
                    value={settings.speech.model}
                    placeholder="如 gpt-4o-mini-tts"
                    onChange={(e) => updateSpeech({ model: e.target.value })}
                  />
                </label>
                <label>
                  默认音色 voice
                  <input
                    value={settings.speech.voice}
                    placeholder="alloy"
                    onChange={(e) => updateSpeech({ voice: e.target.value })}
                  />
                </label>
                <label>
                  转写模型（词级对齐）
                  <input
                    value={settings.speech.transcribeModel}
                    placeholder="whisper-1"
                    onChange={(e) => updateSpeech({ transcribeModel: e.target.value })}
                  />
                </label>
              </div>
              <label>
                API Key
                <input
                  type="password"
                  autoComplete="off"
                  value={settings.speech.apiKey || ''}
                  onChange={(e) => updateSpeech({ apiKey: e.target.value })}
                  placeholder={settings.speech.apiKeyConfigured ? '已配置（留空保持不变）' : '留空则沿用文本服务的 Key'}
                />
              </label>
            </div>

            <div className="provider-section">
              <h3>任务默认值</h3>
              <div className="form-grid">
                <label>
                  默认画面比例
                  <select
                    value={settings.defaults.aspectRatio}
                    onChange={(e) => updateDefaults({ aspectRatio: e.target.value as PublicSettings['defaults']['aspectRatio'] })}
                  >
                    {['16:9', '9:16', '1:1', '4:3', '4:5'].map((ratio) => (
                      <option key={ratio}>{ratio}</option>
                    ))}
                  </select>
                </label>
                <label>
                  默认镜头数
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={settings.defaults.shotCount}
                    onChange={(e) => updateDefaults({ shotCount: Math.min(100, Math.max(1, Math.round(Number(e.target.value) || 1))) })}
                  />
                  <small className="settings-hint">新建项目时默认创建的镜头数量</small>
                </label>
                <label>
                  生成并发数
                  <select value={settings.defaults.concurrency} onChange={(e) => updateDefaults({ concurrency: Number(e.target.value) })}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <small className="settings-hint">并发：同时执行的生成任务数，建议 1-2，设太高容易触发服务限流</small>
                </label>
                <label>
                  失败重试次数
                  <select value={settings.defaults.maxAttempts} onChange={(e) => updateDefaults({ maxAttempts: Number(e.target.value) })}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <small className="settings-hint">重试：单个任务失败后自动重试的最大次数，建议 3</small>
                </label>
              </div>
            </div>

            <div className="provider-section">
              <h3>自定义生成命令</h3>
              <label>
                命令行
                <input
                  value={settings.customCommand}
                  onChange={(e) => setSettings({ ...settings, customCommand: e.target.value })}
                  placeholder="留空则不启用；选择“自定义”生成方式的镜头会执行这条本地命令"
                />
              </label>
            </div>
          </section>
        ) : (
          <section className="settings-panel settings-health" role="tabpanel" aria-label="环境体检">
            <div className="settings-health__intro">
              <p>
                一键检查本机运行环境与服务配置。结果分三档：<strong>正常</strong>（绿色）、<strong>提醒</strong>（橙色）、
                <strong>需处理</strong>（红色），每一项都附带中文修复指引，照着做即可。
              </p>
              <Button
                variant="primary"
                disabled={checking}
                icon={checking ? <LoaderCircle size={15} className="settings-health__spinner" /> : <Activity size={15} />}
                onClick={runCheck}
              >
                {checking ? '体检中……' : report ? '重新体检' : '开始体检'}
              </Button>
            </div>

            {checking && <div className="settings-health__running">正在逐项检查（Node、FFmpeg、Chrome、API 连通等），最长约 15 秒……</div>}
            {healthError && <p className="form-error">体检失败：{healthError}</p>}

            {report && !checking && (
              <>
                <div className="settings-health__summary" role="status">
                  <span className="settings-health__chip settings-health__chip--ok">{report.summary.ok} 项正常</span>
                  <span className="settings-health__dot" aria-hidden>·</span>
                  <span className="settings-health__chip settings-health__chip--warn">{report.summary.warn} 项提醒</span>
                  <span className="settings-health__dot" aria-hidden>·</span>
                  <span className="settings-health__chip settings-health__chip--fail">{report.summary.fail} 项需处理</span>
                </div>
                <ul className="settings-health__list">
                  {report.items.map((item) => (
                    <li key={item.id} className={`settings-check settings-check--${item.status}`}>
                      <StatusIcon status={item.status} />
                      <div className="settings-check__body">
                        <div className="settings-check__head">
                          <strong className="settings-check__name">{item.name}</strong>
                          <span className={`settings-check__status settings-check__status--${item.status}`}>{STATUS_TEXT[item.status]}</span>
                        </div>
                        <p className="settings-check__detail">{item.detail}</p>
                        {item.fix && item.status !== 'ok' && (
                          <details className="settings-check__fix">
                            <summary>查看修复方法</summary>
                            <p>{item.fix}</p>
                          </details>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {!report && !checking && !healthError && (
              <div className="settings-health__empty">尚未体检。点击“开始体检”，约 15 秒内出结果。</div>
            )}

            <div className="settings-doctor">
              <div className="settings-health__intro">
                <p>
                  <strong>数据体检</strong>：只读扫描数据目录（.storyboard-data），揪出坏链素材、孤儿文件、悬空指针、
                  滞留任务与损坏 JSON。<strong>只报告不动手</strong>——绝不自动修复或删除，每一项附手动修复指引。
                </p>
                <Button
                  variant="primary"
                  disabled={doctorRunning}
                  icon={doctorRunning ? <LoaderCircle size={15} className="settings-health__spinner" /> : <HardDrive size={15} />}
                  onClick={runDoctor}
                >
                  {doctorRunning ? '扫描中……' : doctorReport ? '重新扫描' : '扫描数据目录'}
                </Button>
              </div>

              {doctorRunning && <div className="settings-health__running">正在逐项目扫描素材引用、任务目录与体积分布……</div>}
              {doctorError && <p className="form-error">数据体检失败：{doctorError}</p>}

              {doctorReport && !doctorRunning && (
                <>
                  <div className="settings-health__summary" role="status">
                    <span className="settings-doctor__stat">
                      项目 <strong>{doctorReport.stats.projectCount}</strong> 个
                      {doctorReport.stats.corruptProjectCount > 0 && (
                        <em className="settings-doctor__stat-bad">（另有 {doctorReport.stats.corruptProjectCount} 个损坏）</em>
                      )}
                    </span>
                    <span className="settings-health__dot" aria-hidden>·</span>
                    <span className="settings-doctor__stat">素材体积 <strong>{formatMb(doctorReport.stats.assetsBytes)}</strong></span>
                    <span className="settings-health__dot" aria-hidden>·</span>
                    <span className="settings-doctor__stat">备份体积 <strong>{formatMb(doctorReport.stats.backupsBytes)}</strong></span>
                  </div>
                  <ul className="settings-health__list">
                    {doctorReport.items.map((item) => (
                      <li key={item.id} className={`settings-check settings-check--${DOCTOR_LEVEL_CLASS[item.level]}`}>
                        <span className={`settings-doctor__dot settings-doctor__dot--${item.level}`} aria-hidden />
                        <div className="settings-check__body">
                          <div className="settings-check__head">
                            <strong className="settings-check__name">{item.title}</strong>
                            <span className={`settings-check__status settings-check__status--${DOCTOR_LEVEL_CLASS[item.level]}`}>
                              {DOCTOR_LEVEL_TEXT[item.level]}
                            </span>
                            <span className="settings-doctor__scope" title={item.scope}>{item.scope}</span>
                          </div>
                          <p className="settings-check__detail">{item.detail}</p>
                          {item.fixHint && item.level !== 'ok' && (
                            <details className="settings-check__fix">
                              <summary>查看修复指引</summary>
                              <p>{item.fixHint}</p>
                            </details>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {!doctorReport && !doctorRunning && !doctorError && (
                <div className="settings-health__empty">尚未扫描。点击“扫描数据目录”，结果按 需处理 → 提醒 → 正常 排序。</div>
              )}
            </div>
          </section>
        )}

        <footer className="settings-footer">
          <span>{tab === 'services' ? status : ''}</span>
          <Button onClick={onClose}>关闭</Button>
          {tab === 'services' && (
            <Button variant="primary" icon={<Save size={15} />} onClick={save}>
              保存设置
            </Button>
          )}
        </footer>
      </div>
    </Dialog>
  )
}
