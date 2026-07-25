'use client'

import { ClipboardCopy, Eye, Sparkles, Upload } from 'lucide-react'
import { assetUrl } from '@/lib/api-client'
import type { ProjectBackground, Shot } from '@/lib/contracts'

export function AssetCell({ projectId, shot, backgrounds, onPreview, onGenerate, onUpload, onClipboard, onBackgroundChange }: { projectId: string; shot: Shot; backgrounds?: ProjectBackground[]; onPreview: () => void; onGenerate: () => void; onUpload: (file: File) => void; onClipboard?: () => void; onBackgroundChange?: (backgroundId: string) => void }) {
  const asset = shot.assetVersions.find((version) => version.id === shot.activeAssetId)
  return (
    <div className="asset-placeholder">
      <button className="asset-grid-bg asset-preview-button" onClick={asset ? onPreview : undefined} disabled={!asset}>
        {asset ? asset.kind === 'video' ? <video src={assetUrl(projectId, asset.id)} muted preload="metadata" /> : <img src={assetUrl(projectId, asset.id)} alt="当前镜头素材" /> : <span>{shot.taskStatus === 'running' ? '生成中' : shot.taskStatus === 'pending' ? '等待领取' : '等待素材'}</span>}
        {asset && <span className={`review-pill review-${asset.reviewStatus}`}>{asset.reviewStatus === 'approved' ? '已通过' : asset.reviewStatus === 'rejected' ? '已驳回' : `${shot.assetVersions.length} 个版本`}</span>}
      </button>
      <div className="asset-cell-actions">
        <label className="mini-button" title="本地上传"><Upload size={13} /><span>上传</span><input type="file" accept="image/*,video/*" onChange={(e) => { const file = e.target.files?.[0]; if (file) onUpload(file); e.target.value = '' }} /></label>
        {asset && <button className="mini-button" onClick={onPreview}><Eye size={13} />预览</button>}
        {!asset && shot.generationMethod !== 'manual' && <button className="mini-button" onClick={onGenerate}><Sparkles size={13} />生成</button>}
        {shot.generationMethod === 'svg-gen' && onClipboard && (
          <button className="mini-button" title="免 API：复制生成指令发给任意 AI，粘贴 SVG 回来入库" onClick={onClipboard}><ClipboardCopy size={13} />剪贴板</button>
        )}
      </div>
      {Boolean(backgrounds?.length) && onBackgroundChange && (
        <select
          aria-label="镜头背景板"
          title="背景板垫底、本镜素材作前景叠加（两层素材模型）；素材验收对话框里可把图片素材提升为背景板"
          value={shot.backgroundId ?? ''}
          onChange={(event) => onBackgroundChange(event.target.value)}
          style={{ marginTop: 4, width: '100%', fontSize: 12 }}
        >
          <option value="">无背景板</option>
          {backgrounds!.map((background) => (
            <option key={background.id} value={background.id}>垫底：{background.name}</option>
          ))}
        </select>
      )}
    </div>
  )
}
