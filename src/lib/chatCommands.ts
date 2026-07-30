import {
  awardsToCards,
  certificatesToCards,
  experienceToCards,
  paintingsToCards,
  projectsToCards,
  resumeToCards,
} from './localCards'
import type { ChatCard, ChatWidget } from '../types/chat'

interface CardQuickAction {
  type: 'card'
  label: string
  reply: string
  getCards: () => ChatCard[]
}

interface WidgetQuickAction {
  type: 'widget'
  label: string
  reply: string
  widget: ChatWidget
}

export type QuickAction = CardQuickAction | WidgetQuickAction

export const CARD_QUICK_ACTIONS: Omit<CardQuickAction, 'type'>[] = [
  { label: '/projects', reply: 'Here are some of my projects:', getCards: projectsToCards },
  { label: '/experience', reply: "Here's my work experience:", getCards: experienceToCards },
  { label: '/awards', reply: 'Here are some of my awards and achievements:', getCards: awardsToCards },
  { label: '/certificates', reply: 'Here are some of my certificates:', getCards: certificatesToCards },
  { label: '/paintings', reply: 'Here are some of my paintings:', getCards: paintingsToCards },
  { label: '/resume', reply: "Here's my resume:", getCards: resumeToCards },
]

export const WIDGET_QUICK_ACTIONS: Omit<WidgetQuickAction, 'type'>[] = [
  { label: '/leetcode', reply: 'Here are my LeetCode stats:', widget: 'leetcode' },
  { label: '/github', reply: 'Here are my GitHub stats:', widget: 'github' },
]

const ALL_ACTIONS: QuickAction[] = [
  ...CARD_QUICK_ACTIONS.map((a): QuickAction => ({ type: 'card', ...a })),
  ...WIDGET_QUICK_ACTIONS.map((a): QuickAction => ({ type: 'widget', ...a })),
]

/** Matches typed input against the same commands the quick-action buttons use, so
 * typing "/leetcode" behaves identically to clicking the "/leetcode" button instead
 * of falling through to the AI backend (which has no way to trigger the live widgets
 * and can only guess at cards from freeform text). */
export function matchQuickAction(input: string): QuickAction | undefined {
  const normalized = input.trim().toLowerCase()
  return ALL_ACTIONS.find((action) => action.label.toLowerCase() === normalized)
}
