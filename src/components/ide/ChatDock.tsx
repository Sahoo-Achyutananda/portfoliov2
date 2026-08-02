import { useRef, useState, type PointerEvent } from 'react'
import { ClosePixelIcon } from '../icons/pixelIcons'
import { ChatConversation } from '../ChatConversation'
import type { ChatCard, ChatMessage, ChatWidget } from '../../types/chat'

interface ChatDockProps {
  open: boolean
  onClose: () => void
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
}

const DEFAULT_WIDTH = 360
const MIN_WIDTH = 280
const MAX_WIDTH = 720

export function ChatDock({
  open,
  onClose,
  messages,
  isSending,
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
  onSendDirectMessage,
}: ChatDockProps) {
  const [width, setWidth] = useState(DEFAULT_WIDTH)
  const dragOrigin = useRef<{ pointerX: number; width: number } | null>(null)

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    dragOrigin.current = { pointerX: e.clientX, width }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return
    const { pointerX, width: startWidth } = dragOrigin.current
    // Panel is right-docked, so dragging the left edge further left grows it.
    const next = startWidth - (e.clientX - pointerX)
    setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next)))
  }

  const handleDragEnd = () => {
    dragOrigin.current = null
  }

  if (!open) return null

  return (
    <div className="relative flex h-full shrink-0" style={{ width }}>
      <div
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize chat panel"
        className="absolute left-0 top-0 z-10 h-full w-1.5 -translate-x-1/2 cursor-col-resize touch-none hover:bg-[var(--window-accent)]/50"
      />
      <div className="flex h-full w-full min-w-0 flex-col border-l border-[var(--ide-border)] bg-[var(--ide-sidebar-bg)]">
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--ide-border)] px-3 py-2">
          <span className="font-display text-[10px] tracking-wide text-[var(--ide-text-muted)]">CHAT</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="flex h-6 w-6 items-center justify-center text-[var(--ide-text-muted)] hover:text-[var(--ide-text)]"
          >
            <ClosePixelIcon size={12} />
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
            onSendDirectMessage={onSendDirectMessage}
          />
        </div>
      </div>
    </div>
  )
}
