import { ChatConversation } from './ChatConversation'
import {
  CollapsePixelIcon,
  ExpandPixelIcon,
  MoonPixelIcon,
  SunPixelIcon,
  UserPixelIcon,
} from './icons/pixelIcons'
import type { ChatCard, ChatMessage, ChatWidget } from '../types/chat'

interface MobileChatViewProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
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
  onOpenAbout,
  theme,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
}: MobileChatViewProps) {
  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden border-2 border-black bg-white dark:border-neutral-700 dark:bg-neutral-900">
      <div className="relative flex shrink-0 items-center border-b-2 border-black py-2.5 pl-3 dark:border-neutral-700">
        <span className="font-display text-xs text-neutral-800 dark:text-neutral-100">
          Achyutananda
        </span>
        <div className="absolute right-3 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="flex h-7 w-7 items-center justify-center border-2 border-[var(--window-accent)] text-neutral-900 dark:bg-neutral-900 dark:text-neutral-300"
          >
            {theme === 'dark' ? <SunPixelIcon size={14} /> : <MoonPixelIcon size={14} />}
          </button>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="flex h-7 w-7 items-center justify-center border-2 border-[var(--window-accent)] text-neutral-900 dark:bg-neutral-900 dark:text-neutral-300"
          >
            {isFullscreen ? <CollapsePixelIcon size={14} /> : <ExpandPixelIcon size={14} />}
          </button>
          <button
            type="button"
            onClick={onOpenAbout}
            aria-label="About Me"
            title="About Me"
            className="flex h-7 w-7 items-center justify-center border-2 border-[var(--window-accent)] text-neutral-900 dark:bg-neutral-900 dark:text-neutral-300"
          >
            <UserPixelIcon size={14} />
          </button>
        </div>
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
  )
}
