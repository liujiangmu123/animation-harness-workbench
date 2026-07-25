'use client'

import { Bot, FilePlus2, SquareTerminal } from 'lucide-react'
import { Dialog } from '@/components/ui/Dialog'
import css from './motion-library.module.css'

/**
 * 「如何添加动效」静态说明卡：三条扩展路径（表单手填 / motion-extract 提取 / 校验落库）。
 * 纯说明性内容，无任何请求与状态——扩展入口的价值在于让用户知道路在哪。
 */
export function MotionExtendGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} title="如何添加动效" onClose={onClose}>
      <div className={css.guideBody}>
        <p className={css.guideIntro}>
          运动库是数据驱动的：预设从种子文件与自定义存储聚合而来，加一条预设就是加一条数据。三条路径按省事程度排序：
        </p>
        <ol className={css.guideSteps}>
          <li>
            <span className={css.guideStepIcon}><FilePlus2 size={15} aria-hidden="true" /></span>
            <div>
              <strong>表单手填（最快）</strong>
              <p>点右上角「新建预设」，填名称、意图、时长窗与缓动即可入库；自定义预设可随时删除。</p>
            </div>
          </li>
          <li>
            <span className={css.guideStepIcon}><Bot size={15} aria-hidden="true" /></span>
            <div>
              <strong>从参考视频提取（推荐）</strong>
              <p>
                把参考视频 / GIF 丢给 AI 助手，说一句「<b>用 motion-extract 提取</b>」——助手会按
                <code>skills/motion-extract</code> skill 逐帧分析运动轨迹，产出符合 MotionPreset
                规范的预设草稿（含缓动、时长窗、GSAP 提示），确认后写入库。
              </p>
            </div>
          </li>
          <li>
            <span className={css.guideStepIcon}><SquareTerminal size={15} aria-hidden="true" /></span>
            <div>
              <strong>校验落库</strong>
              <p>
                新预设入库后在项目根目录跑一遍校验，守门测试会自动检查 schema 合法性、时长窗与参数纪律：
              </p>
              <pre className={css.guideCommand}>pnpm typecheck &amp;&amp; pnpm test</pre>
            </div>
          </li>
        </ol>
        <p className={css.guideFootnote}>
          提示：预设 id 前缀即来源身份（sc- 为 shotcraft 移植、phy- 为物理演示包），渲染管线按 id 映射，入库后请勿改动 id。
        </p>
      </div>
    </Dialog>
  )
}
