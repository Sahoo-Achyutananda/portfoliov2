import type { LeetCodeStats } from '../types/leetcode'
import type { GitHubStats } from '../types/github'
import type { ChatCard } from '../types/chat'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

export interface ChatReply {
  reply: string
  cards?: ChatCard[]
  showQuickActions?: boolean
}

export async function sendChatMessage(message: string): Promise<ChatReply> {
  try {
    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    })
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    const data = (await res.json()) as {
      reply: string
      cards?: ChatCard[] | null
      showQuickActions?: boolean
    }
    return { reply: data.reply, cards: data.cards ?? undefined, showQuickActions: data.showQuickActions }
  } catch {
    return { reply: `(backend unreachable) placeholder response to: "${message}"`, showQuickActions: true }
  }
}

export async function fetchLeetCodeStats(
  username = 'achyutananda_sahoo',
): Promise<LeetCodeStats | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/leetcode/stats?username=${encodeURIComponent(username)}`,
    )
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return (await res.json()) as LeetCodeStats
  } catch {
    return null
  }
}

export async function fetchGitHubStats(
  username = 'Sahoo-Achyutananda',
): Promise<GitHubStats | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/github/stats?username=${encodeURIComponent(username)}`,
    )
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return (await res.json()) as GitHubStats
  } catch {
    return null
  }
}

export async function sendDirectMessage(text: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text }),
    })
    return res.ok
  } catch {
    return false
  }
}
