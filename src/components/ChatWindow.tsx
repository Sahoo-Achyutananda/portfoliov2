import { FinderWindow } from './FinderWindow'
import { ChatConversation } from './ChatConversation'
import type { ChatMessage } from '../types/chat'
import type { WindowChromeProps } from '../types/window'

interface ChatWindowProps extends WindowChromeProps {
  messages: ChatMessage[]
  isSending: boolean
  onSend: (text: string) => void
}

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
      <ChatConversation messages={messages} isSending={isSending} onSend={onSend} />
    </FinderWindow>
  )
}
