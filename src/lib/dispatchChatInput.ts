import { matchMessageCommand, matchQuickAction, MESSAGE_COMMAND_LABEL } from './chatCommands'
import type { ChatCard, ChatWidget } from '../types/chat'

export interface DispatchChatInputHandlers {
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
}

/** Shared by every chat input surface (the floating chat panel, the mobile view,
 * the VS Code-shell Welcome tab) so slash-command handling stays in one place. */
export function dispatchChatInput(raw: string, handlers: DispatchChatInputHandlers): void {
  const trimmed = raw.trim()
  if (!trimmed) return

  const messageText = matchMessageCommand(trimmed)
  if (messageText !== undefined) {
    if (messageText) {
      handlers.onSendDirectMessage(messageText)
    } else {
      handlers.onAddTextMessage(
        MESSAGE_COMMAND_LABEL,
        `Type your message right after ${MESSAGE_COMMAND_LABEL} — like "${MESSAGE_COMMAND_LABEL} hi, I'd love to connect!"`,
      )
    }
    return
  }

  const action = matchQuickAction(trimmed)
  if (action?.type === 'card') {
    handlers.onAddCardMessage(action.label, action.reply, action.getCards())
  } else if (action?.type === 'widget') {
    handlers.onAddWidgetMessage(action.label, action.reply, action.widget)
  } else if (action?.type === 'text') {
    handlers.onAddTextMessage(action.label, action.reply)
  } else {
    handlers.onSend(trimmed)
  }
}
