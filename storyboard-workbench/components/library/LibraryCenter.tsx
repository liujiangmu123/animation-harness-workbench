'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Palette, Volume2, Waves } from 'lucide-react'
import { StyleLibrary } from '@/components/library/StyleLibrary'
import { MotionLibrary } from '@/components/library/MotionLibrary'
import { SfxLibrary } from '@/components/library/SfxLibrary'

type LibraryTab = 'styles' | 'motion' | 'sfx'

export function LibraryCenter() {
  const [tab, setTab] = useState<LibraryTab>('styles')
  return (
    <main className="library-center-shell">
      <header className="app-header">
        <div className="brand-mark" aria-hidden="true">▦</div>
        <strong>资产库</strong>
        <Link className="back-link" href="/"><ArrowLeft size={15} />项目首页</Link>
        <div className="header-spacer" />
        <nav className="library-tabs" aria-label="资产库分类">
          <button className={`library-tab ${tab === 'styles' ? 'active' : ''}`} onClick={() => setTab('styles')}>
            <Palette size={15} />风格库
          </button>
          <button className={`library-tab ${tab === 'motion' ? 'active' : ''}`} onClick={() => setTab('motion')}>
            <Waves size={15} />运动库
          </button>
          <button className={`library-tab ${tab === 'sfx' ? 'active' : ''}`} onClick={() => setTab('sfx')}>
            <Volume2 size={15} />音效库
          </button>
        </nav>
      </header>
      <section className="library-center-content">
        {tab === 'styles' ? <StyleLibrary /> : tab === 'motion' ? <MotionLibrary /> : <SfxLibrary />}
      </section>
    </main>
  )
}
