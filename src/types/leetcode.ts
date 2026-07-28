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
}
