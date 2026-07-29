import { FinderWindow } from './FinderWindow'
import type { WindowChromeProps } from '../types/window'

export function AboutWindow({
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: WindowChromeProps) {
  return (
    <FinderWindow
      title="About Me"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
        <h2 className="font-display text-sm text-neutral-900 dark:text-neutral-100">
          Achyutananda Sahoo
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Placeholder bio — replace this with a couple of sentences about who you are, what you
          build, and what you&apos;re currently focused on.
        </p>
      </div>
    </FinderWindow>
  )
}
