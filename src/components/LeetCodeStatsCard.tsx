import { CodePixelIcon, RefreshPixelIcon } from './icons/pixelIcons'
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

interface LeetCodeStatsCardProps {
  /** 'wide' places contest info in a right-hand column (desktop widget); 'stacked'
   * (default) puts it below everything, better suited to a narrow chat message. */
  layout?: 'stacked' | 'wide'
}

export function LeetCodeStatsCard({ layout = 'stacked' }: LeetCodeStatsCardProps) {
  const { stats, isLoading, error, refresh } = useLeetCodeStats()
  const isWide = layout === 'wide'

  const solvedSection = stats && (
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
  )

  const heatmapSection = stats && (
    <div className="w-full">
      <p className="mb-1.5 text-xs text-neutral-500 dark:text-neutral-500">Submissions</p>
      <Heatmap data={stats.submissionCalendar} />
    </div>
  )

  const contestSection = stats && stats.contestRating !== null && (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-neutral-500 dark:text-neutral-500">Contest Rating</p>
        <p className="font-display text-sm text-neutral-900 dark:text-neutral-100">
          {Math.round(stats.contestRating)}
        </p>
      </div>
      <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-500">
        {stats.contestAttended} contests attended
        {stats.contestTopPercentage !== null && ` · top ${stats.contestTopPercentage}%`}
      </p>

      {stats.contestHistory.length > 0 && (
        <div className="mt-3 flex flex-col gap-1.5">
          {stats.contestHistory.slice(0, 5).map((c) => (
            <div
              key={c.title}
              className="flex items-center justify-between border border-black px-2 py-1 text-xs dark:border-neutral-700"
            >
              <span className="truncate text-neutral-700 dark:text-neutral-300">{c.title}</span>
              <span
                className={
                  c.trendDirection === 'UP'
                    ? 'shrink-0 text-green-600 dark:text-green-400'
                    : 'shrink-0 text-red-600 dark:text-red-400'
                }
              >
                {c.trendDirection === 'UP' ? '▲' : '▼'} {Math.round(c.rating)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className="flex w-full flex-col border-2 border-black bg-white dark:border-neutral-700 dark:bg-neutral-900">
      <div className="relative flex items-center justify-center gap-2 border-b-2 border-black py-2.5 dark:border-neutral-700 dark:text-neutral-100">
        <CodePixelIcon size={16} />
        <span className="font-display text-xs">LeetCode</span>
        <button
          type="button"
          onClick={refresh}
          disabled={isLoading}
          aria-label="Reload LeetCode stats"
          title="Reload"
          className="absolute right-2.5 flex h-6 w-6 items-center justify-center text-neutral-500 hover:text-neutral-900 disabled:opacity-40 dark:text-neutral-500 dark:hover:text-neutral-100"
        >
          <RefreshPixelIcon size={13} className={isLoading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className={isWide ? 'flex gap-4 p-4' : 'flex flex-col gap-4 p-4'}>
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

        {stats &&
          (isWide ? (
            <>
              <div className="flex flex-1 flex-col gap-4">
                {solvedSection}
                {heatmapSection}
              </div>
              {contestSection && (
                <div className="w-56 shrink-0 border-l-2 border-black pl-4 dark:border-neutral-700">
                  {contestSection}
                </div>
              )}
            </>
          ) : (
            <>
              {solvedSection}
              {heatmapSection}
              {contestSection && (
                <div className="w-full border-t-2 border-black pt-3 dark:border-neutral-700">
                  {contestSection}
                </div>
              )}
            </>
          ))}
      </div>
    </div>
  )
}
