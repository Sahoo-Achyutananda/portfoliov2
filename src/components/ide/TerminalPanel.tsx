import { useRef, useState, type PointerEvent } from 'react'

const DEFAULT_HEIGHT = 192
const MIN_HEIGHT = 100
const MAX_HEIGHT = 480

export function TerminalPanel() {
  const [height, setHeight] = useState(DEFAULT_HEIGHT)
  const dragOrigin = useRef<{ pointerY: number; height: number } | null>(null)

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    dragOrigin.current = { pointerY: e.clientY, height }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return
    const { pointerY, height: startHeight } = dragOrigin.current
    // Panel is bottom-docked, so dragging the top edge further up grows it.
    const next = startHeight - (e.clientY - pointerY)
    setHeight(Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, next)))
  }

  const handleDragEnd = () => {
    dragOrigin.current = null
  }

  return (
    <div
      className="relative flex shrink-0 flex-col border-t border-[var(--ide-border)] bg-[var(--ide-editor-bg)]"
      style={{ height }}
    >
      <div
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        role="separator"
        aria-orientation="horizontal"
        aria-label="Resize terminal panel"
        className="absolute left-0 top-0 z-10 h-1.5 w-full -translate-y-1/2 cursor-row-resize touch-none hover:bg-[var(--window-accent)]/50"
      />
      <div className="flex shrink-0 items-center border-b border-[var(--ide-border)] px-3 py-1.5">
        <span className="font-display text-[10px] tracking-wide text-[var(--ide-text-muted)]">
          TERMINAL
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-3 font-sans text-sm text-[var(--ide-text)]">
        <span className="text-[var(--window-accent)]">visitor@portfolio</span>
        <span className="text-[var(--ide-text-muted)]">:~$ </span>
        <span className="animate-pulse">▌</span>
      </div>
    </div>
  )
}
