import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Send } from 'lucide-react';
import { ChatCardCarousel } from './ChatCardCarousel'
import { LeetCodeStatsCard } from './LeetCodeStatsCard'
import { GitHubStatsCard } from './GitHubStatsCard'
import { useTypewriter } from '../hooks/useTypewriter'
import { matchQuickAction } from '../lib/chatCommands'
import type { ChatCard, ChatMessage, ChatWidget } from '../types/chat'

interface ChatConversationProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  quickActions?: ReactNode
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
  quickActions,
}: ChatConversationProps) {
  const [value, setValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const typedPlaceholder = useTypewriter(EXAMPLE_PROMPTS)
  const typedLoadingText = useTypewriter(EXAMPLE_LOADING_TEXT)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, isSending])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return

    const action = matchQuickAction(trimmed)
    if (action?.type === 'card') {
      onAddCardMessage(action.label, action.reply, action.getCards())
    } else if (action?.type === 'widget') {
      onAddWidgetMessage(action.label, action.reply, action.widget)
    } else if (action?.type === 'text') {
      onAddTextMessage(action.label, action.reply)
    } else {
      onSend(trimmed)
    }
    setValue('')
  }

  return (
    <div className="flex h-full flex-col">
      {quickActions}

      <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 &&
          (quickActions ? (
            <p className="mt-6 px-4 text-center text-sm text-neutral-400 dark:text-neutral-500">
              Those buttons up top? Basically my skill bar — tap{' '}
              <span className="font-medium text-neutral-500 dark:text-neutral-400">/paintings</span>{' '}
              to see the paintings I've made, or any of the others. Type{' '}
              <span className="font-medium text-neutral-500 dark:text-neutral-400">/help</span> for
              the full list, or just ask a question below.
            </p>
          ) : (
            <p className="mt-6 px-4 text-center text-sm text-neutral-400 dark:text-neutral-500">
              Ask a question, or type a command like{' '}
              <span className="font-medium text-neutral-500 dark:text-neutral-400">/projects</span> or{' '}
              <span className="font-medium text-neutral-500 dark:text-neutral-400">/resume</span>.
              Type{' '}
              <span className="font-medium text-neutral-500 dark:text-neutral-400">/help</span> to
              see all of them.
            </p>
          ))}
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
        className="flex items-center gap-2 border-t-2 border-black p-3 dark:border-neutral-700"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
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
