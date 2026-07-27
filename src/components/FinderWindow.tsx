import { useRef, type PointerEvent, type ReactNode } from 'react'

interface FinderWindowProps {
  title: string
  x: number
  y: number
  zIndex: number
  maximized: boolean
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
          ? 'fixed inset-4 z-0 flex flex-col overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-2xl'
          : 'absolute flex h-[420px] w-[640px] max-w-[90vw] flex-col overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-2xl'
      }
      style={maximized ? { zIndex } : { left: x, top: y, zIndex }}
      onPointerDownCapture={onFocus}
    >
      <div
        className={`flex items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5 ${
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
          className="h-3 w-3 rounded-full bg-neutral-400 hover:bg-neutral-500"
        />
        <span className="h-3 w-3 rounded-full bg-neutral-300" />
        <button
          type="button"
          onClick={onToggleMaximize}
          aria-label={maximized ? 'Restore' : 'Maximize'}
          className="h-3 w-3 rounded-full bg-neutral-300 hover:bg-neutral-500"
        />
        <span className="ml-2 text-sm font-medium text-neutral-600">{title}</span>
      </div>
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  )
}
