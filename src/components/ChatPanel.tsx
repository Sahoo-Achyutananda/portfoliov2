import { useEffect } from 'react'
import { ClosePixelIcon } from './icons/pixelIcons'
import { ChatConversation } from './ChatConversation'
import type { ChatCard, ChatMessage, ChatWidget } from '../types/chat'

interface ChatPanelProps {
  open: boolean
  onClose: () => void
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
}

export function ChatPanel({
  open,
  onClose,
  messages,
  isSending,
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
}: ChatPanelProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 animate-in fade-in bg-black/30"
        onClick={onClose}
      />
      <div className="fixed left-1/2 top-16 bottom-24 z-50 flex w-[clamp(400px,35vw,560px)] max-w-[90vw] -translate-x-1/2 animate-in fade-in zoom-in-95 flex-col overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_0_var(--window-accent)] dark:border-neutral-700 dark:bg-neutral-900">
        <div className="flex items-center justify-between border-b-2 border-black bg-neutral-100 px-4 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
          <span className="font-display text-[13px] text-neutral-700 dark:text-neutral-300">Ask Me Anything</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-6 w-6 items-center justify-center border border-black hover:bg-red-400 dark:border-neutral-600 dark:hover:bg-red-600"
          >
            <ClosePixelIcon size={13} />
          </button>
        </div>

        <div className="min-h-0 flex-1">
          <ChatConversation
            messages={messages}
            isSending={isSending}
            onSend={onSend}
            onAddCardMessage={onAddCardMessage}
            onAddWidgetMessage={onAddWidgetMessage}
            onAddTextMessage={onAddTextMessage}
          />
        </div>
      </div>
    </>
  )
}
