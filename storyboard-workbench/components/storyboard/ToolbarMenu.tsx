'use client'

import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import '@/app/styles/editor-toolbar.css'

export type ToolbarMenuItem = {
  key: string
  label: string
  icon?: ReactNode
  title?: string
  disabled?: boolean
  /** 提供 href 时渲染为外链菜单项,新标签打开(如资产库/素材检索) */
  href?: string
  onSelect?: () => void
}

/**
 * 工具栏分组下拉菜单:点击开合,Escape/外点关闭,方向键在菜单项间移动焦点。
 * 触发按钮 aria-haspopup/aria-expanded,菜单项 = 图标 + 文案 + title,支持 disabled。
 */
export function ToolbarMenu({ label, items }: { label: string; items: ToolbarMenuItem[] }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  const enabledItems = () =>
    Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)') ?? [])

  const focusItem = (index: number) => {
    const nodes = enabledItems()
    if (nodes.length === 0) return
    nodes[((index % nodes.length) + nodes.length) % nodes.length].focus()
  }

  const close = (refocusTrigger: boolean) => {
    setOpen(false)
    if (refocusTrigger) triggerRef.current?.focus()
  }

  // 外点关闭
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  // 打开后聚焦第一个可用菜单项,方向键即可继续导航
  useEffect(() => {
    if (open) focusItem(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const onRootKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!open) return
    if (event.key === 'Escape') { event.stopPropagation(); close(true); return }
    if (event.key === 'Tab') { close(true); return }
    const nodes = enabledItems()
    const current = nodes.indexOf(document.activeElement as HTMLElement)
    if (event.key === 'ArrowDown') { event.preventDefault(); focusItem(current + 1) }
    else if (event.key === 'ArrowUp') { event.preventDefault(); focusItem(current - 1) }
    else if (event.key === 'Home') { event.preventDefault(); focusItem(0) }
    else if (event.key === 'End') { event.preventDefault(); focusItem(nodes.length - 1) }
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !open) { event.preventDefault(); setOpen(true) }
  }

  return (
    <div className="toolbar-menu" ref={rootRef} onKeyDown={onRootKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        className="button button-secondary toolbar-menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onTriggerKeyDown}
      >
        <span>{label}</span>
        <ChevronDown size={14} className="toolbar-menu-chevron" aria-hidden="true" />
      </button>
      {open && (
        <div className="toolbar-menu-list" role="menu" id={menuId} aria-label={label} ref={listRef}>
          {items.map((item) =>
            item.href ? (
              <a
                key={item.key}
                className="toolbar-menu-item"
                role="menuitem"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                title={item.title}
                onClick={() => close(false)}
              >
                <span className="toolbar-menu-item-icon" aria-hidden="true">{item.icon}</span>
                <span className="toolbar-menu-item-label">{item.label}</span>
              </a>
            ) : (
              <button
                key={item.key}
                type="button"
                className="toolbar-menu-item"
                role="menuitem"
                title={item.title}
                disabled={item.disabled}
                onClick={() => { item.onSelect?.(); close(true) }}
              >
                <span className="toolbar-menu-item-icon" aria-hidden="true">{item.icon}</span>
                <span className="toolbar-menu-item-label">{item.label}</span>
              </button>
            ),
          )}
        </div>
      )}
    </div>
  )
}
