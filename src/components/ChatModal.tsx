import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { ChatMessage } from '../types/chat'

interface ChatModalProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onClose: () => void
}

export function ChatModal({ messages, isSending, onSend, onClose }: ChatModalProps) {
  const [value, setValue] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
      onClick={onClose}
    >
      <div
        className="flex h-[60vh] w-[60vw] min-h-[420px] min-w-[360px] max-w-[90vw] flex-col overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_0_#000]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-black bg-neutral-100 px-4 py-2.5">
          <span className="font-display text-[10px] text-neutral-700">Ask me anything</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-3 w-3 border border-black bg-neutral-400 hover:bg-neutral-500"
          />
        </div>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.length === 0 && (
            <p className="mt-6 text-center text-sm text-neutral-400">
              Ask a question to get started.
            </p>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                  m.role === 'user'
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-800'
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-start">
              <div className="max-w-[80%] rounded-2xl bg-neutral-100 px-3 py-2 text-sm text-neutral-400">
                Thinking...
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t-2 border-black p-3"
        >
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border-2 border-black bg-neutral-100 px-4 py-2 text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
          />
          <button
            type="submit"
            disabled={isSending}
            className="shrink-0 border-2 border-black bg-neutral-900 px-4 py-2 font-display text-[9px] text-white disabled:opacity-40 enabled:hover:bg-neutral-700"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}
