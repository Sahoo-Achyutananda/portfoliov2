import { useEffect } from 'react'
import { ClosePixelIcon } from './icons/pixelIcons'
import { LeetCodeStatsCard } from './LeetCodeStatsCard'
import { GitHubStatsCard } from './GitHubStatsCard'

interface WidgetsPanelProps {
  open: boolean
  onClose: () => void
}

export function WidgetsPanel({ open, onClose }: WidgetsPanelProps) {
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
      <div className="fixed left-4 top-4 bottom-24 z-50 flex w-[620px] max-w-[90vw] animate-in fade-in slide-in-from-left-8 flex-col overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_0_var(--window-accent)] dark:border-neutral-700 dark:bg-neutral-900">
        <div className="flex items-center justify-between border-b-2 border-black bg-neutral-100 px-4 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
          <span className="font-display text-[13px] text-neutral-700 dark:text-neutral-300">Widgets</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-6 w-6 items-center justify-center border border-black hover:bg-red-400 dark:border-neutral-600 dark:hover:bg-red-600"
          >
            <ClosePixelIcon size={13} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          <div className="flex flex-col gap-4">
            <LeetCodeStatsCard layout="wide" />
            <GitHubStatsCard layout="wide" />
          </div>
        </div>
      </div>
    </>
  )
}
