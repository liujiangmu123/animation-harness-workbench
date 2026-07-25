'use client'

import type { StylePreset } from '@/lib/contracts'

export function PaletteStrip({ palette }: { palette: StylePreset['palette'] }) {
  const colors = [palette.bg, palette.primary, palette.secondary, ...palette.accent]
  return (
    <span className="palette-strip" aria-hidden="true">
      {colors.map((color, index) => <span key={`${color}-${index}`} style={{ background: color }} />)}
    </span>
  )
}
