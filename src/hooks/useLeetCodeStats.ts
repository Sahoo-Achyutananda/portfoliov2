import { useEffect, useState } from 'react'
import type { LeetCodeStats } from '../types/leetcode'
import { fetchLeetCodeStats } from '../lib/api'

export function useLeetCodeStats(username?: string) {
  const [stats, setStats] = useState<LeetCodeStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)

    fetchLeetCodeStats(username).then((data) => {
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
