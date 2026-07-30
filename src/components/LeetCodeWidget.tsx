import { useRef, useState, type PointerEvent } from 'react'
import { LeetCodeStatsCard } from './LeetCodeStatsCard'

const HANDLE_POSITIONS = [
  'top-0 left-0 -translate-x-1/2 -translate-y-1/2',
  'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
  'top-0 right-0 translate-x-1/2 -translate-y-1/2',
  'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
  'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
  'bottom-0 left-0 -translate-x-1/2 translate-y-1/2',
  'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
  'bottom-0 right-0 translate-x-1/2 translate-y-1/2',
]

export function LeetCodeWidget() {
  const [pos, setPos] = useState({ right: 500, y: 36 })
  const dragOrigin = useRef<{
    pointerX: number
    pointerY: number
    right: number
    y: number
  } | null>(null)

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    dragOrigin.current = { pointerX: e.clientX, pointerY: e.clientY, right: pos.right, y: pos.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return
    const { pointerX, pointerY, right, y } = dragOrigin.current
    setPos({ right: right - (e.clientX - pointerX), y: y + (e.clientY - pointerY) })
  }

  const handleDragEnd = () => {
    dragOrigin.current = null
  }

  return (
    <div
      className="absolute z-0 w-80 cursor-grab active:cursor-grabbing"
      style={{ right: pos.right, top: pos.y }}
      onPointerDown={handleDragStart}
      onPointerMove={handleDragMove}
      onPointerUp={handleDragEnd}
    >
      {HANDLE_POSITIONS.map((position) => (
        <span
          key={position}
          className={`pointer-events-none absolute z-10 h-2 w-2 border border-black bg-white dark:border-neutral-700 dark:bg-neutral-900 ${position}`}
        />
      ))}

      <LeetCodeStatsCard />
    </div>
  )
}
