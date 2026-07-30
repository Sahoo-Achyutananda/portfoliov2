import { useRef, useState, type PointerEvent } from 'react'
import { Code2 } from 'lucide-react'
import { useLeetCodeStats } from '../hooks/useLeetCodeStats'
import { Heatmap } from './Heatmap'
import type { LeetCodeStats } from '../types/leetcode'

const DIFFICULTIES = [
  { solvedKey: 'easySolved', totalKey: 'easyTotal', label: 'Easy', color: 'bg-green-500' },
  { solvedKey: 'mediumSolved', totalKey: 'mediumTotal', label: 'Medium', color: 'bg-amber-500' },
  { solvedKey: 'hardSolved', totalKey: 'hardTotal', label: 'Hard', color: 'bg-red-500' },
] as const satisfies readonly {
  solvedKey: keyof LeetCodeStats
  totalKey: keyof LeetCodeStats
  label: string
  color: string
}[]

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

interface DifficultyBarProps {
  label: string
  solved: number
  total: number
  color: string
}

function DifficultyBar({ label, solved, total, color }: DifficultyBarProps) {
  const pct = total > 0 ? Math.min(100, (solved / total) * 100) : 0

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
        <span>{label}</span>
        <span>
          {solved}/{total}
        </span>
      </div>
      <div className="h-2.5 w-full border border-black bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-700">
        <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function LeetCodeWidget() {
  const { stats, isLoading, error } = useLeetCodeStats()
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
      className="absolute z-0 flex w-80 cursor-grab flex-col border-2 border-black bg-white active:cursor-grabbing dark:border-neutral-700 dark:bg-neutral-900"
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

      <div className="flex items-center justify-center gap-2 border-b-2 border-black py-2.5 dark:border-neutral-700 dark:text-neutral-100">
        <Code2 size={16} />
        <span className="font-display text-xs">LeetCode</span>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {isLoading && (
          <p className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-500">
            Loading...
          </p>
        )}

        {error && !isLoading && (
          <p className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-500">
            Couldn&apos;t load LeetCode stats.
          </p>
        )}

        {stats && (
          <>
            <div className="flex w-full items-center gap-4">
              <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-4 border-black bg-neutral-900 text-white dark:border-neutral-600 dark:bg-neutral-100 dark:text-neutral-900">
                <span className="font-display text-xl">{stats.totalSolved}</span>
                <span className="text-xs text-neutral-300 dark:text-neutral-500">solved</span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                {DIFFICULTIES.map(({ solvedKey, totalKey, label, color }) => (
                  <DifficultyBar
                    key={label}
                    label={label}
                    solved={stats[solvedKey]}
                    total={stats[totalKey]}
                    color={color}
                  />
                ))}
              </div>
            </div>

            <div className="w-full">
              <p className="mb-1.5 text-xs text-neutral-500 dark:text-neutral-500">Submissions</p>
              <Heatmap data={stats.submissionCalendar} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
