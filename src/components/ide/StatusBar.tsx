import { SourceControlPixelIcon, TerminalPixelIcon } from '../icons/pixelIcons'

interface StatusBarProps {
  isTerminalOpen: boolean
  onToggleTerminal: () => void
}

export function StatusBar({ isTerminalOpen, onToggleTerminal }: StatusBarProps) {
  return (
    <div className="flex h-6 shrink-0 items-center justify-between bg-[var(--window-accent)] px-3 text-sm text-[var(--window-accent-foreground)]">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <SourceControlPixelIcon size={13} />
          main
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleTerminal}
          title="Toggle Terminal (Ctrl+`)"
          aria-pressed={isTerminalOpen}
          className={`flex items-center gap-1 px-1 hover:brightness-90 ${isTerminalOpen ? 'underline' : ''}`}
        >
          <TerminalPixelIcon size={14} />
          Terminal
        </button>
        <span>Ln 1, Col 1</span>
        <span>UTF-8</span>
      </div>
    </div>
  )
}
