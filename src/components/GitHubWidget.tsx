import { useRef, useState, type PointerEvent } from 'react'
import { GitBranch } from 'lucide-react'
import { useGitHubStats } from '../hooks/useGitHubStats'
import { Heatmap } from './Heatmap'
import { pinnedRepos, type PinnedRepo } from '../data/pinnedRepos'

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

function toUnixKeyedCalendar(calendar: Record<string, number>): Record<string, number> {
  const result: Record<string, number> = {}
  for (const [date, level] of Object.entries(calendar)) {
    const unixSeconds = Math.floor(new Date(`${date}T00:00:00`).getTime() / 1000)
    result[String(unixSeconds)] = level
  }
  return result
}

function RepoRow({ repo }: { repo: PinnedRepo }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noreferrer"
      className="flex flex-col gap-0.5 border border-black px-2.5 py-1.5 text-xs hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
    >
      <span className="font-medium text-neutral-800 dark:text-neutral-200">{repo.name}</span>
      <span className="text-neutral-500 dark:text-neutral-500">{repo.language}</span>
    </a>
  )
}

export function GitHubWidget() {
  const { stats, isLoading, error } = useGitHubStats()
  const [pos, setPos] = useState({ right: 150, y: 36 })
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
    // moving right (positive dx) should DECREASE distance-from-right
    setPos({
      right: right - (e.clientX - pointerX),
      y: y + (e.clientY - pointerY),
    })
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
        <GitBranch size={16} />
        <span className="font-display text-xs">GitHub</span>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {isLoading && (
          <p className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-500">
            Loading...
          </p>
        )}

        {error && !isLoading && (
          <p className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-500">
            Couldn&apos;t load GitHub stats.
          </p>
        )}

        {stats && (
          <>
            <div className="flex w-full flex-col gap-3">
              {pinnedRepos.map((repo) => (
                <RepoRow key={repo.name} repo={repo} />
              ))}
            </div>

            <div className="w-full">
              <p className="mb-1.5 text-xs text-neutral-500 dark:text-neutral-500">Contributions</p>
              <Heatmap data={toUnixKeyedCalendar(stats.contributionCalendar)} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
