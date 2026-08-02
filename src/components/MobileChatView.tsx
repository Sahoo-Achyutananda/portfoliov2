import { useState } from 'react'
import { ChatConversation } from './ChatConversation'
import { MobileMenu } from './MobileMenu'
import { MenuPixelIcon } from './icons/pixelIcons'
import type { ChatCard, ChatMessage, ChatWidget } from '../types/chat'

interface MobileChatViewProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
  onOpenAbout: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  isFullscreen: boolean
  onToggleFullscreen: () => void
}

export function MobileChatView({
  messages,
  isSending,
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
  onSendDirectMessage,
  onOpenAbout,
  theme,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
}: MobileChatViewProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden border-2 border-black bg-white dark:border-neutral-700 dark:bg-neutral-900">
      <div className="relative flex shrink-0 items-center justify-center border-b-2 border-black py-2.5 dark:border-neutral-700">
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          title="Menu"
          className="absolute left-3 flex h-7 w-7 items-center justify-center border-2 border-[var(--window-accent)] text-neutral-900 dark:bg-neutral-900 dark:text-neutral-300"
        >
          <MenuPixelIcon size={14} />
        </button>
        <span className="font-display text-xs text-neutral-800 dark:text-neutral-100">
          Achyutananda
        </span>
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

      <MobileMenu
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSend={onSend}
        onAddCardMessage={onAddCardMessage}
        onAddWidgetMessage={onAddWidgetMessage}
        onAddTextMessage={onAddTextMessage}
        onSendDirectMessage={onSendDirectMessage}
        onOpenAbout={onOpenAbout}
        theme={theme}
        onToggleTheme={onToggleTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
      />
    </div>
  )
}
