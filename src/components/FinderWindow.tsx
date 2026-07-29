import { useRef, type PointerEvent, type ReactNode } from 'react'

interface FinderWindowProps {
  title: string
  x: number
  y: number
  zIndex: number
  maximized: boolean
  width?: string
  height?: string
  onClose: () => void
  onFocus: () => void
  onMove: (x: number, y: number) => void
  onToggleMaximize: () => void
  children: ReactNode
}

export function FinderWindow({
  title,
  x,
  y,
  zIndex,
  maximized,
  width,
  height,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
  children,
}: FinderWindowProps) {
  const dragOrigin = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(
    null,
  )

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    if (maximized) return
    if ((e.target as HTMLElement).closest('button')) return
    onFocus()
    dragOrigin.current = { pointerX: e.clientX, pointerY: e.clientY, x, y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return
    const { pointerX, pointerY, x: originX, y: originY } = dragOrigin.current
    onMove(originX + (e.clientX - pointerX), originY + (e.clientY - pointerY))
  }

  const handleDragEnd = () => {
    dragOrigin.current = null
  }

  return (
    <div
      className={
        maximized
          ? 'fixed inset-4 z-0 flex flex-col overflow-hidden border-2 border-black bg-white dark:border-neutral-700 dark:bg-neutral-900'
          : 'absolute flex max-w-[90vw] flex-col overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_0_#000] dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[6px_6px_0_0_#000]'
      }
      style={
        maximized
          ? { zIndex }
          : { left: x, top: y, zIndex, width: width ?? '640px', height: height ?? '420px' }
      }
      onPointerDownCapture={onFocus}
    >
      <div
        className={`flex items-center gap-2 border-b-2 border-black bg-neutral-100 px-4 py-2.5 dark:border-neutral-700 dark:bg-neutral-800 ${
          maximized ? '' : 'cursor-grab active:cursor-grabbing'
        }`}
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="h-3 w-3 border border-black bg-neutral-400 hover:bg-neutral-500 dark:border-neutral-600 dark:bg-neutral-600 dark:hover:bg-neutral-500"
        />
        <span className="h-3 w-3 border border-black bg-neutral-300 dark:border-neutral-600 dark:bg-neutral-500" />
        <button
          type="button"
          onClick={onToggleMaximize}
          aria-label={maximized ? 'Restore' : 'Maximize'}
          className="h-3 w-3 border border-black bg-neutral-300 hover:bg-neutral-500 dark:border-neutral-600 dark:bg-neutral-500 dark:hover:bg-neutral-400"
        />
        <span className="ml-2 font-display text-[13px] text-neutral-700 dark:text-neutral-300">{title}</span>
      </div>
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  )
}
