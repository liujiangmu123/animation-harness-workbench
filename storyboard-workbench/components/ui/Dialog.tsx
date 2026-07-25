'use client'

import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import '@/app/styles/dialog-a11y.css'

// 当前打开的对话框面板集合。多层弹窗同时打开时,Escape/Tab 只由"最上层"处理;
// 同级 dialog 在本项目里全部常驻挂载(z-index 相同),DOM 文档序即视觉叠放序,
// 所以用 DOM 位置判定最上层,而不是按打开时间记栈。
const openPanels: HTMLElement[] = []
// 计数式 body 滚动锁:任意一层打开即锁定,全部关闭才解锁
let scrollLockCount = 0

function isTopPanel(panel: HTMLElement): boolean {
  let top: HTMLElement | null = null
  for (const candidate of openPanels) {
    if (!candidate.isConnected) continue
    if (!top || top.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_FOLLOWING) top = candidate
  }
  return top === panel
}

// 不做布局类可见性判断(offsetParent 在 jsdom 下恒为 null),按语义选择器 + 显式隐藏标记过滤
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'summary',
  'audio[controls]',
  'video[controls]',
  '[contenteditable="true"]',
  '[tabindex]',
].join(', ')

function focusableElements(panel: HTMLElement): HTMLElement[] {
  return Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      element.getAttribute('tabindex') !== '-1' &&
      element.getAttribute('aria-hidden') !== 'true' &&
      !element.closest('[hidden]'),
  )
}

export function Dialog({
  open,
  title,
  onClose,
  children,
  wide = false,
}: {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  const titleId = useId()
  const panelRef = useRef<HTMLElement>(null)
  // onClose 走 ref:使用方几乎都传内联箭头函数,避免其身份变化引发打开期 effect 重跑(重移焦点/重记触发元素)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // 触发元素必须在"渲染期"记录:children 里的 autoFocus 在提交阶段就会把焦点抢进面板,
  // 等到 effect 再读 document.activeElement 记到的是弹窗内部元素,关闭时还原不回触发处
  const openerRef = useRef<HTMLElement | null>(null)
  const wasOpenRef = useRef(false)
  if (open && !wasOpenRef.current && typeof document !== 'undefined') {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
  }
  wasOpenRef.current = open

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return
    const opener = openerRef.current
    openPanels.push(panel)
    if (++scrollLockCount === 1) document.body.classList.add('dialog-scroll-lock')

    // 焦点移入面板:首个可聚焦元素,兜底面板本身(tabIndex=-1);若 autoFocus 已把焦点带进来则不抢
    if (!panel.contains(document.activeElement)) {
      const target = focusableElements(panel)[0] ?? panel
      target.focus()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      // defaultPrevented / stopPropagation(如 ToolbarMenu 消费 Escape)到不了这里或在此被跳过,
      // 嵌套弹窗时非最上层不响应——保证一次按键只关一层、内部菜单优先
      if (event.defaultPrevented || !isTopPanel(panel)) return
      if (event.key === 'Escape') {
        if (event.isComposing) return // 输入法组合中的 Escape 是取消组合,不关弹窗
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusableElements(panel)
      if (items.length === 0) {
        event.preventDefault()
        panel.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      const inside = active instanceof HTMLElement && panel.contains(active)
      if (event.shiftKey) {
        if (!inside || active === first) {
          event.preventDefault()
          last.focus()
        }
      } else if (!inside || active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      const index = openPanels.indexOf(panel)
      if (index !== -1) openPanels.splice(index, 1)
      if (--scrollLockCount === 0) document.body.classList.remove('dialog-scroll-lock')
      // 焦点还原到触发元素;触发元素已随外层一起卸载时(多层同时关闭)跳过,由外层弹窗自己还原
      if (opener?.isConnected) opener.focus()
    }
  }, [open])

  if (!open) return null
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        ref={panelRef}
        className={`dialog-panel ${wide ? 'dialog-wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="dialog-header">
          <h2 id={titleId}>{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label="关闭"><X size={18} /></button>
        </header>
        {children}
      </section>
    </div>
  )
}
