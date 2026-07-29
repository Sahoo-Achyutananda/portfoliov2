import { useEffect, useRef, useState, type FormEvent } from 'react'
import { FinderWindow } from './FinderWindow'
import { ChatCardCarousel } from './ChatCardCarousel'
import { useTypewriter } from '../hooks/useTypewriter'
import type { ChatMessage } from '../types/chat'
import type { WindowChromeProps } from '../types/window'

interface ChatWindowProps extends WindowChromeProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
}

const EXAMPLE_PROMPTS = [
  'What projects have you built?',
  "What's your tech stack?",
  'Tell me about your work experience.',
  'What awards have you won?',
  'Show me your GitHub stats.',
]

const EXAMPLE_LOADING_TEXT = [
  '...',
]

export function ChatWindow({
  messages,
  isSending,
  onSend,
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: ChatWindowProps) {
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
    if (!value.trim()) return
    onSend(value)
    setValue('')
  }

  return (
    <FinderWindow
      title="Ask Me Anything"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      width="35vw"
      height="calc(100vh - 96px)"
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full flex-col">
        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.length === 0 && (
            <p className="mt-6 text-center text-sm text-neutral-400 dark:text-neutral-500">
              Ask a question to get started.
            </p>
          )}
          {messages.map((m) => (
            <div key={m.id} className="flex flex-col">
              <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] border-2 border-black px-3 py-2 text-sm dark:border-neutral-700 ${
                    m.role === 'user'
                      ? 'bg-[var(--window-accent)] text-[var(--window-accent-foreground)]'
                      : 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
                  }`}
                >
                  {m.content}
                </div>
              </div>
              {m.cards && m.cards.length > 0 && <ChatCardCarousel cards={m.cards} />}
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
            Send
          </button>
        </form>
      </div>
    </FinderWindow>
  )
}
