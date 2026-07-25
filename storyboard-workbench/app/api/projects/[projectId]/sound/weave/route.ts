import { NextResponse } from 'next/server'
import { z } from 'zod'
import type { SfxCue, Shot } from '@/lib/contracts'
import { errorResponse } from '@/lib/errors'
import { getProject, updateProject } from '@/lib/project-store'
import { AUTO_NOTE_MARK, weaveShotSfx, type WovenCue } from '@/lib/sound-weave'

export const runtime = 'nodejs'

type Context = { params: Promise<{ projectId: string }> }

const BodySchema = z.object({ dryRun: z.boolean().default(true) }).catch({ dryRun: true })

/** 重织前剥掉历史 auto 行（note 带 [auto] 标记），用户手填 cue 原样保留——重复编织幂等 */
function stripAutoCues(shot: Shot): Shot {
  if (!shot.sound) return shot
  return { ...shot, sound: { ...shot.sound, sfx: shot.sound.sfx.filter((cue) => !cue.note.includes(AUTO_NOTE_MARK)) } }
}

/** 写回存储时剥掉 layer/source 扩展字段（SfxCueSchema 核心字段），note 保留 [auto] 标记 */
function toStoredCue(cue: WovenCue): SfxCue {
  return {
    event: cue.event,
    type: cue.type,
    ...(cue.atMs !== undefined ? { atMs: cue.atMs } : {}),
    ...(cue.gainDb !== undefined ? { gainDb: cue.gainDb } : {}),
    note: cue.note,
  }
}

/** 运动音效编织：body { dryRun?: boolean }（默认 true 只预览）；dryRun=false 时把编织结果写回各镜 sound.sfx（只改 sound，其他字段原样） */
export async function POST(request: Request, { params }: Context) {
  try {
    const { projectId } = await params
    const body = BodySchema.parse(await request.json().catch(() => ({})))
    const project = await getProject(projectId)

    const baseShots = project.shots.map(stripAutoCues)
    const shots = baseShots.map((shot) => ({ shotId: shot.id, cues: weaveShotSfx(shot) }))

    let applied = false
    if (!body.dryRun) {
      const cuesByShot = new Map<string, WovenCue[]>(shots.map((entry) => [entry.shotId, entry.cues]))
      await updateProject(projectId, {
        shots: baseShots.map((shot) => {
          const cues = cuesByShot.get(shot.id)
          if (!cues) return shot
          return { ...shot, sound: { sfx: cues.map(toStoredCue), bgmNote: shot.sound?.bgmNote ?? '' } }
        }),
      })
      applied = true
    }
    return NextResponse.json({ data: { shots, applied } })
  } catch (error) {
    return errorResponse(error)
  }
}
