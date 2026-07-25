import { Composition, type CalculateMetadataFunction } from 'remotion'
import { StoryboardComposition } from './StoryboardComposition'
import { FPS, totalFrames, type StoryboardProps } from './props'

const defaults: StoryboardProps = {
  aspectRatio: '9:16',
  title: 'Codex 分镜台',
  scenes: [{ scriptText: '镜头预览', visualPrompt: '等待生成内容', durationSec: 3, rollType: 'b-roll' }],
}

function dimensions(ratio: string) {
  if (ratio === '16:9') return { width: 1920, height: 1080 }
  if (ratio === '1:1') return { width: 1080, height: 1080 }
  if (ratio === '4:3') return { width: 1440, height: 1080 }
  if (ratio === '4:5') return { width: 1080, height: 1350 }
  return { width: 1080, height: 1920 }
}

const calculateMetadata: CalculateMetadataFunction<StoryboardProps> = ({ props }) => ({
  ...dimensions(props.aspectRatio),
  durationInFrames: totalFrames(props.scenes, FPS),
})

export function RemotionRoot() {
  return (
    <Composition
      id="StoryboardScene"
      component={StoryboardComposition}
      durationInFrames={90}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={defaults}
      calculateMetadata={calculateMetadata}
    />
  )
}
