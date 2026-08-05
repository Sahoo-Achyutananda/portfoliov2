import { CONTENT_QUICK_ACTIONS } from '../lib/chatCommands'
import { dispatchChatInput, type DispatchChatInputHandlers } from '../lib/dispatchChatInput'

/** A WhatsApp-style row of quick-reply pills attached to a chat message, so a
 * visitor can tap their way to real content instead of typing a command. */
export function QuickActionButtons(handlers: DispatchChatInputHandlers) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {CONTENT_QUICK_ACTIONS.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={() => dispatchChatInput(action.label, handlers)}
          className="rounded-full border-2 border-[var(--window-accent)] px-3 py-1 text-xs font-medium text-[var(--window-accent)] hover:bg-[var(--window-accent)]/10"
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}
