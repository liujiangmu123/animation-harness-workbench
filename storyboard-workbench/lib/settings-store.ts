import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { z } from 'zod'
import { PublicSettingsSchema, type PublicSettings } from '@/lib/contracts'
import { atomicWriteJson, DATA_ROOT, ensureDataRoot, readJson } from '@/lib/project-store'

const SETTINGS_FILE = path.join(DATA_ROOT, 'settings.json')
const SECRETS_FILE = path.join(DATA_ROOT, 'secrets.json')

const SaveProviderSchema = z.object({ baseUrl: z.string(), model: z.string(), apiKey: z.string().optional() })
const SaveSpeechSchema = SaveProviderSchema.extend({
  voice: z.string().default('alloy'),
  transcribeModel: z.string().default('whisper-1'),
})
export const SaveSettingsSchema = z.object({
  text: SaveProviderSchema,
  image: SaveProviderSchema,
  video: SaveProviderSchema,
  speech: SaveSpeechSchema.default({ baseUrl: '', model: '', voice: 'alloy', transcribeModel: 'whisper-1' }),
  defaults: PublicSettingsSchema.shape.defaults,
  customCommand: z.string().default(''),
})

type Secrets = { text?: string; image?: string; video?: string; speech?: string }

const DEFAULT_SPEECH = { baseUrl: '', model: '', apiKeyConfigured: false, voice: 'alloy', transcribeModel: 'whisper-1' }

const defaults: PublicSettings = {
  text: { baseUrl: 'https://api.openai.com/v1', model: 'gpt-4.1-mini', apiKeyConfigured: false },
  // gpt-image-1 于 2026-10-23、gpt-image-1.5 于 2026-12-01 退役(OpenAI deprecations 页 2026-06-02 通告),
  // 官方推荐替代均为 gpt-image-2,默认迁至 gpt-image-2;
  // defaults 只影响未写过 settings.json 的用户,存量配置不改盘,由环境体检提示手动迁移
  image: { baseUrl: 'https://api.openai.com/v1', model: 'gpt-image-2', apiKeyConfigured: false },
  video: { baseUrl: '', model: '', apiKeyConfigured: false },
  speech: DEFAULT_SPEECH,
  defaults: { aspectRatio: '9:16', shotCount: 6, maxAttempts: 3, concurrency: 1 },
  customCommand: '',
}

async function readSecrets(): Promise<Secrets> {
  try {
    return (await readJson(SECRETS_FILE)) as Secrets
  } catch {
    return {}
  }
}

export async function getSettings(): Promise<PublicSettings> {
  await ensureDataRoot()
  try {
    const value = PublicSettingsSchema.parse(await readJson(SETTINGS_FILE))
    const secrets = await readSecrets()
    return {
      ...value,
      text: { ...value.text, apiKeyConfigured: Boolean(secrets.text || process.env.TEXT_API_KEY) },
      image: { ...value.image, apiKeyConfigured: Boolean(secrets.image || process.env.IMAGE_API_KEY) },
      video: { ...value.video, apiKeyConfigured: Boolean(secrets.video || process.env.VIDEO_API_KEY) },
      speech: {
        ...value.speech,
        apiKeyConfigured: Boolean(secrets.speech || process.env.SPEECH_API_KEY || secrets.text || process.env.TEXT_API_KEY),
      },
    }
  } catch {
    return defaults
  }
}

export async function saveSettings(raw: unknown): Promise<PublicSettings> {
  const input = SaveSettingsSchema.parse(raw)
  await mkdir(DATA_ROOT, { recursive: true })
  const currentSecrets = await readSecrets()
  const secrets: Secrets = {
    text: input.text.apiKey?.trim() || currentSecrets.text,
    image: input.image.apiKey?.trim() || currentSecrets.image,
    video: input.video.apiKey?.trim() || currentSecrets.video,
    speech: input.speech.apiKey?.trim() || currentSecrets.speech,
  }
  await atomicWriteJson(SECRETS_FILE, secrets)
  const publicValue = PublicSettingsSchema.parse({
    text: { ...input.text, apiKeyConfigured: Boolean(secrets.text) },
    image: { ...input.image, apiKeyConfigured: Boolean(secrets.image) },
    video: { ...input.video, apiKeyConfigured: Boolean(secrets.video) },
    speech: { ...input.speech, apiKeyConfigured: Boolean(secrets.speech || secrets.text) },
    defaults: input.defaults,
    customCommand: input.customCommand,
  })
  await atomicWriteJson(SETTINGS_FILE, publicValue)
  return publicValue
}

export async function getProviderConfig(kind: 'text' | 'image' | 'video' | 'speech') {
  const settings = await getSettings()
  const secrets = await readSecrets()
  const envKey =
    kind === 'text' ? process.env.TEXT_API_KEY
    : kind === 'image' ? process.env.IMAGE_API_KEY
    : kind === 'video' ? process.env.VIDEO_API_KEY
    : process.env.SPEECH_API_KEY
  // 语音服务缺省复用文本服务的 Key/baseUrl（TTS 常与文本走同一网关）
  const fallbackKey = kind === 'speech' ? process.env.TEXT_API_KEY || secrets.text || '' : ''
  const config = { ...settings[kind], apiKey: envKey || secrets[kind] || fallbackKey }
  if (kind === 'speech' && !config.baseUrl) config.baseUrl = settings.text.baseUrl
  return config
}
