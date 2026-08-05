import { DEFAULT_QUICK_ACTIONS } from '../lib/chatCommands'
import { dispatchChatInput, type DispatchChatInputHandlers } from '../lib/dispatchChatInput'

/** WhatsApp-style quick-reply buttons attached to a chat message, one per
 * line, full width - so a visitor can tap their way to real content instead
 * of typing a command. */
export function QuickActionButtons(handlers: DispatchChatInputHandlers) {
  return (
    <div className="mt-2 flex w-full max-w-[80%] flex-col gap-1">
      {DEFAULT_QUICK_ACTIONS.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={() => dispatchChatInput(action.label, handlers)}
          className="w-full rounded-md border-2 border-[var(--window-accent)] bg-[var(--window-accent)]/10 px-3 py-2 text-center text-sm font-medium text-[var(--window-accent)] hover:bg-[var(--window-accent)]/20"
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}
