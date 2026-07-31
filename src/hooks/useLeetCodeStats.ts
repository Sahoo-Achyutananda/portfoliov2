import { useCallback, useEffect, useState } from 'react'
import type { LeetCodeStats } from '../types/leetcode'
import { fetchLeetCodeStats } from '../lib/api'
import { getCachedStats, setCachedStats } from '../lib/statsCache'

export function useLeetCodeStats(username?: string) {
  const cacheKey = `leetcode:${username ?? 'default'}`
  const [stats, setStats] = useState<LeetCodeStats | null>(() =>
    getCachedStats<LeetCodeStats>(cacheKey),
  )
  const [isLoading, setIsLoading] = useState(stats === null)

  const refresh = useCallback(() => {
    setIsLoading(true)
    fetchLeetCodeStats(username).then((data) => {
      if (data) setCachedStats(cacheKey, data)
      setStats(data)
      setIsLoading(false)
    })
  }, [cacheKey, username])

  useEffect(() => {
    if (getCachedStats<LeetCodeStats>(cacheKey)) return

    let cancelled = false
    setIsLoading(true)
    fetchLeetCodeStats(username).then((data) => {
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
