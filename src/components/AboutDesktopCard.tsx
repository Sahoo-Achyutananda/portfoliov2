import { useRef, useState, type PointerEvent } from 'react'
import { getAge, profile } from '../data/profile'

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

export function AboutDesktopCard() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const dragOrigin = useRef<{
    pointerX: number
    pointerY: number
    x: number
    y: number
  } | null>(null)

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a')) return
    dragOrigin.current = { pointerX: e.clientX, pointerY: e.clientY, x: pos.x, y: pos.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return
    const { pointerX, pointerY, x, y } = dragOrigin.current
    setPos({ x: x + (e.clientX - pointerX), y: y + (e.clientY - pointerY) })
  }

  const handleDragEnd = () => {
    dragOrigin.current = null
  }

  return (
    <div
      className="absolute z-0 w-[clamp(240px,30vw,400px)] cursor-grab active:cursor-grabbing"
      style={{
        left: '50%',
        top: '50%',
        transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
      }}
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

      <div className="flex w-full flex-col gap-3 border-2 border-black bg-white p-[clamp(1.5rem,4vw,2.75rem)] dark:border-neutral-700 dark:bg-neutral-900">
        <h2 className="text-[clamp(0.85rem,1.8vw,1.05rem)] font-display leading-snug text-neutral-900 dark:text-neutral-100">
          {profile.name}
        </h2>
        <p className="text-[clamp(0.65rem,1.2vw,0.8rem)] text-neutral-500 dark:text-neutral-500">
          {getAge()} · {profile.location}
        </p>
        <p className="text-[clamp(0.7rem,1.3vw,0.85rem)] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {profile.currentStatus}.
        </p>
        <p className="text-[clamp(0.65rem,1.2vw,0.8rem)] leading-relaxed text-neutral-500 dark:text-neutral-500">
          {profile.mostRecentRole}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
          <a
            href={`mailto:${profile.email}`}
            className="text-[clamp(0.65rem,1.2vw,0.8rem)] font-medium text-[var(--window-accent)] underline underline-offset-2"
          >
            {profile.email}
          </a>
          <a
            href={profile.website}
            target="_blank"
            rel="noreferrer"
            className="text-[clamp(0.65rem,1.2vw,0.8rem)] font-medium text-[var(--window-accent)] underline underline-offset-2"
          >
            Website
          </a>
        </div>
      </div>
    </div>
  )
}
