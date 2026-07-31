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
  description: string
  reply: string
  getCards: () => ChatCard[]
}

interface WidgetQuickAction {
  type: 'widget'
  label: string
  description: string
  reply: string
  widget: ChatWidget
}

interface TextQuickAction {
  type: 'text'
  label: string
  reply: string
}

export type QuickAction = CardQuickAction | WidgetQuickAction | TextQuickAction

export const CARD_QUICK_ACTIONS: Omit<CardQuickAction, 'type'>[] = [
  {
    label: '/projects',
    description: 'software projects',
    reply: 'Here are some of my projects:',
    getCards: projectsToCards,
  },
  {
    label: '/experience',
    description: 'work experience & internships',
    reply: "Here's my work experience:",
    getCards: experienceToCards,
  },
  {
    label: '/awards',
    description: 'awards and achievements',
    reply: 'Here are some of my awards and achievements:',
    getCards: awardsToCards,
  },
  {
    label: '/certificates',
    description: 'certificates',
    reply: 'Here are some of my certificates:',
    getCards: certificatesToCards,
  },
  {
    label: '/paintings',
    description: "paintings I've made",
    reply: 'Here are some of my paintings:',
    getCards: paintingsToCards,
  },
  {
    label: '/resume',
    description: 'my resume',
    reply: "Here's my resume:",
    getCards: resumeToCards,
  },
]

export const WIDGET_QUICK_ACTIONS: Omit<WidgetQuickAction, 'type'>[] = [
  { label: '/leetcode', description: 'live LeetCode stats', reply: 'Here are my LeetCode stats:', widget: 'leetcode' },
  { label: '/github', description: 'live GitHub stats', reply: 'Here are my GitHub stats:', widget: 'github' },
]

const ALL_ACTIONS: (CardQuickAction | WidgetQuickAction)[] = [
  ...CARD_QUICK_ACTIONS.map((a): CardQuickAction => ({ type: 'card', ...a })),
  ...WIDGET_QUICK_ACTIONS.map((a): WidgetQuickAction => ({ type: 'widget', ...a })),
]

export const HELP_ACTION: TextQuickAction = {
  type: 'text',
  label: '/help',
  reply: [
    "Here's everything I can pull up instantly:",
    '',
    ...ALL_ACTIONS.map((a) => `- **${a.label}** — ${a.description}`),
    '- **/help** — show this list again',
  ].join('\n'),
}

export interface QuickActionSummary {
  label: string
  description: string
}

/** Full command list for UI surfaces that need to list/filter them (e.g. the
 * VS Code-style command-palette autocomplete), without exposing each action's
 * card/widget payload. */
export function listQuickActions(): QuickActionSummary[] {
  return [
    ...ALL_ACTIONS.map((a) => ({ label: a.label, description: a.description })),
    { label: HELP_ACTION.label, description: 'show this list again' },
  ]
}

/** Matches typed input against the same commands the quick-action buttons use, so
 * typing "/leetcode" behaves identically to clicking the "/leetcode" button instead
 * of falling through to the AI backend (which has no way to trigger the live widgets
 * and can only guess at cards from freeform text). */
export function matchQuickAction(input: string): QuickAction | undefined {
  const normalized = input.trim().toLowerCase()
  if (normalized === HELP_ACTION.label) return HELP_ACTION
  return ALL_ACTIONS.find((action) => action.label.toLowerCase() === normalized)
}
