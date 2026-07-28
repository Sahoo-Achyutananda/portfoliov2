import { useEffect, useState } from 'react'
import type { GitHubStats } from '../types/github'
import { fetchGitHubStats } from '../lib/api'

export function useGitHubStats(username?: string) {
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)

    fetchGitHubStats(username).then((data) => {
      if (cancelled) return
      setStats(data)
      setIsLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [username])

  return { stats, isLoading, error: !isLoading && stats === null }
}
