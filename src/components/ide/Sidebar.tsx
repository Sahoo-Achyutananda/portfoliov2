import { useRef, useState, type PointerEvent } from 'react'
import { FileTree } from './FileTree'
import { FILE_TREE } from './fileTreeData'
import type { EditorTab } from '../../types/editorTab'

interface SidebarProps {
  activeTabId: string
  onOpenTab: (tab: EditorTab) => void
}

const DEFAULT_WIDTH = 240
const MIN_WIDTH = 180
const MAX_WIDTH = 560

export function Sidebar({ activeTabId, onOpenTab }: SidebarProps) {
  const [width, setWidth] = useState(DEFAULT_WIDTH)
  const dragOrigin = useRef<{ pointerX: number; width: number } | null>(null)

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    dragOrigin.current = { pointerX: e.clientX, width }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return
    const { pointerX, width: startWidth } = dragOrigin.current
    const next = startWidth + (e.clientX - pointerX)
    setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next)))
  }

  const handleDragEnd = () => {
    dragOrigin.current = null
  }

  return (
    <div className="relative flex h-full shrink-0" style={{ width }}>
      <div className="flex h-full w-full min-w-0 flex-col overflow-y-auto border-r border-[var(--ide-border)] bg-[var(--ide-sidebar-bg)]">
        <div className="px-3 py-2 font-display text-[10px] tracking-wide text-[var(--ide-text-muted)]">
          EXPLORER
        </div>
        <FileTree nodes={FILE_TREE} activeTabId={activeTabId} onOpenTab={onOpenTab} />
      </div>
      <div
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize sidebar"
        className="absolute right-0 top-0 z-10 h-full w-1.5 translate-x-1/2 cursor-col-resize touch-none hover:bg-[var(--window-accent)]/50"
      />
    </div>
  )
}
