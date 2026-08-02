import { useEffect } from 'react'
import {
  ClosePixelIcon,
  CollapsePixelIcon,
  ExpandPixelIcon,
  MoonPixelIcon,
  SunPixelIcon,
  UserPixelIcon,
} from './icons/pixelIcons'
import { listQuickActions } from '../lib/chatCommands'
import { dispatchChatInput } from '../lib/dispatchChatInput'
import type { ChatCard, ChatWidget } from '../types/chat'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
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

const COMMANDS = listQuickActions()

const ROW_CLASS =
  'flex items-center gap-2 rounded-md border border-transparent px-2.5 py-2 text-left hover:border-[var(--window-accent)]/30 hover:bg-[var(--window-accent)]/10'

export function MobileMenu({
  open,
  onClose,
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
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const pick = (label: string) => {
    dispatchChatInput(label, {
      onSend,
      onAddCardMessage,
      onAddWidgetMessage,
      onAddTextMessage,
      onSendDirectMessage,
    })
    onClose()
  }

  return (
    <>
      <div className="fixed inset-0 z-40 animate-in fade-in bg-black/30" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 z-50 flex w-[85vw] max-w-xs animate-in fade-in slide-in-from-left flex-col overflow-hidden border-r-2 border-black bg-white dark:border-neutral-700 dark:bg-neutral-900">
        <div className="flex shrink-0 items-center justify-between border-b-2 border-black px-4 py-2.5 dark:border-neutral-700">
          <span className="font-display text-sm text-neutral-800 dark:text-neutral-100">Menu</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-6 w-6 items-center justify-center border border-black hover:bg-red-400 dark:border-neutral-600 dark:hover:bg-red-600"
          >
            <ClosePixelIcon size={13} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2">
          {COMMANDS.map((action) => (
            <button key={action.label} type="button" onClick={() => pick(action.label)} className={`${ROW_CLASS} flex-col items-start gap-0.5`}>
              <span className="text-[16px] font-medium text-neutral-800 dark:text-neutral-200">
                {action.label}
              </span>
              <span className="text-[16px] text-neutral-500 dark:text-neutral-400">{action.description}</span>
            </button>
          ))}
        </div>

        <div className="flex shrink-0 flex-col gap-0.5 border-t border-neutral-200 p-2 dark:border-neutral-800">
          <button type="button" onClick={onToggleTheme} className={ROW_CLASS}>
            {theme === 'dark' ? (
              <SunPixelIcon size={14} className="text-neutral-500 dark:text-neutral-400" />
            ) : (
              <MoonPixelIcon size={14} className="text-neutral-500 dark:text-neutral-400" />
            )}
            <span className="text-[16px] font-medium text-neutral-800 dark:text-neutral-200">
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </span>
          </button>
          <button type="button" onClick={onToggleFullscreen} className={ROW_CLASS}>
            {isFullscreen ? (
              <CollapsePixelIcon size={14} className="text-neutral-500 dark:text-neutral-400" />
            ) : (
              <ExpandPixelIcon size={14} className="text-neutral-500 dark:text-neutral-400" />
            )}
            <span className="text-[16px] font-medium text-neutral-800 dark:text-neutral-200">
              {isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenAbout()
              onClose()
            }}
            className={ROW_CLASS}
          >
            <UserPixelIcon size={14} className="text-neutral-500 dark:text-neutral-400" />
            <span className="text-[16px] font-medium text-neutral-800 dark:text-neutral-200">About Me</span>
          </button>
        </div>
      </div>
    </>
  )
}
