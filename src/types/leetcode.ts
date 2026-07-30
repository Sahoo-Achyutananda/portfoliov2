export interface ContestHistoryEntry {
  title: string
  rating: number
  ranking: number
  problemsSolved: number
  totalProblems: number
  trendDirection: string
}

export interface LeetCodeStats {
  username: string
  totalSolved: number
  easySolved: number
  mediumSolved: number
  hardSolved: number
  easyTotal: number
  mediumTotal: number
  hardTotal: number
  totalActiveDays: number
  streak: number
  submissionCalendar: Record<string, number>
  contestRating: number | null
  contestAttended: number
  contestGlobalRanking: number | null
  contestTopPercentage: number | null
  contestHistory: ContestHistoryEntry[]
}
