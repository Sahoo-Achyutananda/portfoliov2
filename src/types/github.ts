export interface GitHubStats {
  username: string
  publicRepos: number
  followers: number
  following: number
  totalStars: number
  contributionCalendar: Record<string, number>
}
