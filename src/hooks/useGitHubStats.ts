import { useCallback, useEffect, useState } from 'react'
import type { GitHubStats } from '../types/github'
import { fetchGitHubStats } from '../lib/api'
import { getCachedStats, setCachedStats } from '../lib/statsCache'

export function useGitHubStats(username?: string) {
  const cacheKey = `github:${username ?? 'default'}`
  const [stats, setStats] = useState<GitHubStats | null>(() => getCachedStats<GitHubStats>(cacheKey))
  const [isLoading, setIsLoading] = useState(stats === null)

  const refresh = useCallback(() => {
    setIsLoading(true)
    fetchGitHubStats(username).then((data) => {
      if (data) setCachedStats(cacheKey, data)
      setStats(data)
      setIsLoading(false)
    })
  }, [cacheKey, username])

  useEffect(() => {
    if (getCachedStats<GitHubStats>(cacheKey)) return

    let cancelled = false
    setIsLoading(true)
    fetchGitHubStats(username).then((data) => {
      if (cancelled) return
      if (data) setCachedStats(cacheKey, data)
      setStats(data)
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [cacheKey, username])

  return { stats, isLoading, error: !isLoading && stats === null, refresh }
}
