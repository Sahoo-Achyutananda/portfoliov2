import {
  awardsToCards,
  certificatesToCards,
  educationToCards,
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
    label: '/education',
    description: 'my education background',
    reply: "Here's my education:",
    getCards: educationToCards,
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

export const MESSAGE_COMMAND_LABEL = '/message'

export const HELP_ACTION: TextQuickAction = {
  type: 'text',
  label: '/help',
  reply: [
    "Here's everything I can pull up instantly:",
    '',
    ...ALL_ACTIONS.map((a) => `- **${a.label}** — ${a.description}`),
    `- **${MESSAGE_COMMAND_LABEL} <text>** — send me a direct message`,
    '- **/help** — show this list again',
  ].join('\n'),
}

export interface QuickActionSummary {
  label: string
  description: string
}

/** A small, deliberately hand-picked set (not derived from the full command
 * list) shown as WhatsApp-style quick-reply buttons on the chat's welcome
 * message and attached to off-topic/generic replies. Kept short on purpose -
 * this is a nudge toward the highlights, not a full menu (that's what typing
 * "/" or /help is for). */
export const DEFAULT_QUICK_ACTIONS: QuickActionSummary[] = [
  { label: '/experience', description: 'work experience & internships' },
  { label: '/projects', description: 'software projects' },
  { label: HELP_ACTION.label, description: 'show all commands' },
]

/** Full command list for UI surfaces that need to list/filter them (e.g. the
 * VS Code-style command-palette autocomplete), without exposing each action's
 * card/widget payload. */
export function listQuickActions(): QuickActionSummary[] {
  return [
    ...ALL_ACTIONS.map((a) => ({ label: a.label, description: a.description })),
    { label: MESSAGE_COMMAND_LABEL, description: 'send me a direct message' },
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

/** Unlike every other command, /message takes free-text after it, so it can't be
 * an exact-match lookup like matchQuickAction - returns the trimmed text after
 * "/message ", '' if someone types bare "/message" with nothing after, or
 * undefined if this isn't a /message command at all. */
export function matchMessageCommand(input: string): string | undefined {
  const trimmed = input.trim()
  const lower = trimmed.toLowerCase()
  if (lower === MESSAGE_COMMAND_LABEL) return ''
  if (!lower.startsWith(`${MESSAGE_COMMAND_LABEL} `)) return undefined
  return trimmed.slice(MESSAGE_COMMAND_LABEL.length).trim()
}
