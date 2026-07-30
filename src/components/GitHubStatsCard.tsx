import { GitBranch } from 'lucide-react'
import { useGitHubStats } from '../hooks/useGitHubStats'
import { Heatmap } from './Heatmap'
import { pinnedRepos, type PinnedRepo } from '../data/pinnedRepos'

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

export function GitHubStatsCard() {
  const { stats, isLoading, error } = useGitHubStats()

  return (
    <div className="flex w-full flex-col border-2 border-black bg-white dark:border-neutral-700 dark:bg-neutral-900">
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
