import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Send } from 'lucide-react';
import { ChatCardCarousel } from './ChatCardCarousel'
import { LeetCodeStatsCard } from './LeetCodeStatsCard'
import { GitHubStatsCard } from './GitHubStatsCard'
import { useTypewriter } from '../hooks/useTypewriter'
import { dispatchChatInput } from '../lib/dispatchChatInput'
import { listQuickActions } from '../lib/chatCommands'
import { QuickActionButtons } from './QuickActionButtons'
import type { ChatCard, ChatMessage, ChatWidget } from '../types/chat'

const ALL_COMMANDS = listQuickActions()

interface ChatConversationProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
}

const EXAMPLE_PROMPTS = [
  'What projects have you built?',
  "What's your tech stack?",
  'Tell me about your work experience.',
  'What awards have you won?',
  'Show me your GitHub stats.',
]

const EXAMPLE_LOADING_TEXT = ['...']

export function ChatConversation({
  messages,
  isSending,
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
  onSendDirectMessage,
}: ChatConversationProps) {
  const [value, setValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const typedPlaceholder = useTypewriter(EXAMPLE_PROMPTS)
  const typedLoadingText = useTypewriter(EXAMPLE_LOADING_TEXT)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, isSending])

  const matches = useMemo(() => {
    if (!value.startsWith('/')) return []
    const query = value.slice(1).toLowerCase()
    return ALL_COMMANDS.filter((a) => a.label.slice(1).toLowerCase().startsWith(query))
  }, [value])

  const isAutocompleteOpen = isFocused && matches.length > 0

  const pick = (label: string) => {
    setValue(`${label} `)
    setHighlightedIndex(0)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isAutocompleteOpen) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightedIndex((i) => (i + 1) % matches.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightedIndex((i) => (i - 1 + matches.length) % matches.length)
    } else if (e.key === 'Enter' || e.key === 'Tab') {
      e.preventDefault()
      pick(matches[highlightedIndex].label)
    } else if (e.key === 'Escape') {
      setIsFocused(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    dispatchChatInput(value, {
      onSend,
      onAddCardMessage,
      onAddWidgetMessage,
      onAddTextMessage,
      onSendDirectMessage,
    })
    setValue('')
  }

  return (
    <div className="flex h-full flex-col">
      <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-start">
            <div className="max-w-[80%] border-2 border-black bg-neutral-100 px-3 py-2 text-sm text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
              Hey, I'm Achyutananda's portfolio assistant. Ask me anything, or tap one of these
              to get started:
            </div>
            <QuickActionButtons
              onSend={onSend}
              onAddCardMessage={onAddCardMessage}
              onAddWidgetMessage={onAddWidgetMessage}
              onAddTextMessage={onAddTextMessage}
              onSendDirectMessage={onSendDirectMessage}
            />
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className="flex flex-col">
            <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] overflow-hidden border-2 border-black px-3 py-2 text-sm break-words dark:border-neutral-700 ${
                  m.role === 'user'
                    ? 'bg-[var(--window-accent)] text-[var(--window-accent-foreground)]'
                    : 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
                }`}
              >
                {m.role === 'assistant' ? (
                  <div className="flex flex-col gap-2 [&_a]:break-words [&_a]:text-[var(--window-accent)] [&_a]:underline [&_a]:underline-offset-2 [&_code]:break-words [&_code]:bg-black/10 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_li]:mt-0.5 [&_ol]:list-decimal [&_ol]:pl-4 [&_pre]:overflow-x-auto [&_pre]:bg-black/10 [&_pre]:p-2 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-4 dark:[&_code]:bg-white/10 dark:[&_pre]:bg-white/10">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  m.content
                )}
              </div>
            </div>
            {m.cards && m.cards.length > 0 && <ChatCardCarousel cards={m.cards} />}
            {m.widget === 'leetcode' && (
              <div className="mt-2">
                <LeetCodeStatsCard />
              </div>
            )}
            {m.widget === 'github' && (
              <div className="mt-2">
                <GitHubStatsCard />
              </div>
            )}
            {m.role === 'assistant' && m.showQuickActions && (
              <QuickActionButtons
                onSend={onSend}
                onAddCardMessage={onAddCardMessage}
                onAddWidgetMessage={onAddWidgetMessage}
                onAddTextMessage={onAddTextMessage}
                onSendDirectMessage={onSendDirectMessage}
              />
            )}
          </div>
        ))}
        {isSending && (
          <div className="flex justify-start">
            <div className="min-w-[10%] max-w-[80%] border-2 border-black bg-neutral-100 px-3 py-2 text-sm text-neutral-400 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-500">
              {`Loading ${typedLoadingText}`}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="relative flex items-center gap-2 border-t-2 border-black p-3 dark:border-neutral-700"
      >
        {isAutocompleteOpen && (
          <ul className="absolute bottom-full left-3 right-3 mb-1 max-h-64 overflow-y-auto border-2 border-black bg-white shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
            {matches.map((action, index) => (
              <li key={action.label}>
                <button
                  type="button"
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    pick(action.label)
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm ${
                    index === highlightedIndex
                      ? 'bg-[var(--window-accent)]/25'
                      : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <span className="font-medium text-neutral-800 dark:text-neutral-200">{action.label}</span>
                  <span className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                    {action.description}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setHighlightedIndex(0)
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFocused ? 'Type a message...' : `${typedPlaceholder}|`}
          className="flex-1 border-2 border-black bg-neutral-100 px-4 py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400 focus:border-[var(--window-accent)] focus:ring-2 focus:ring-[var(--window-accent)] dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:placeholder:text-neutral-500"
        />
        <button
          type="submit"
          disabled={isSending}
          className="shrink-0 border-2 border-black bg-[var(--window-accent)] px-4 py-2 font-display text-[11px] text-[var(--window-accent-foreground)] disabled:opacity-40 enabled:hover:brightness-90"
        >
          <Send />
        </button>
      </form>
    </div>
  )
}
