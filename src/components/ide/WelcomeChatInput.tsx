import { useMemo, useState, type FormEvent, type KeyboardEvent } from 'react'
import { CommandAutocomplete } from './CommandAutocomplete'
import { listQuickActions } from '../../lib/chatCommands'
import { dispatchChatInput } from '../../lib/dispatchChatInput'
import type { ChatCard, ChatWidget } from '../../types/chat'

interface WelcomeChatInputProps {
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
  onSubmitted: () => void
}

const ALL_COMMANDS = listQuickActions()

export function WelcomeChatInput({
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
  onSendDirectMessage,
  onSubmitted,
}: WelcomeChatInputProps) {
  const [value, setValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(0)

  const matches = useMemo(() => {
    if (!value.startsWith('/')) return []
    const query = value.slice(1).toLowerCase()
    return ALL_COMMANDS.filter((a) => a.label.slice(1).toLowerCase().startsWith(query))
  }, [value])

  const isAutocompleteOpen = isFocused && matches.length > 0

  const submit = (text: string) => {
    dispatchChatInput(text, {
      onSend,
      onAddCardMessage,
      onAddWidgetMessage,
      onAddTextMessage,
      onSendDirectMessage,
    })
    setValue('')
    onSubmitted()
  }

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
    if (!value.trim()) return
    submit(value)
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      {isAutocompleteOpen && (
        <CommandAutocomplete
          matches={matches}
          highlightedIndex={highlightedIndex}
          onHover={setHighlightedIndex}
          onPick={pick}
        />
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
        placeholder="Ask anything about me?"
        className="w-full border border-[var(--ide-border)] bg-[var(--ide-titlebar-bg)] px-4 py-2.5 text-sm text-[var(--ide-text)] outline-none placeholder:text-[var(--ide-text-muted)] focus:border-[var(--window-accent)]"
      />
    </form>
  )
}
