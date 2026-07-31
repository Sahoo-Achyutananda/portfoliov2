import type { QuickActionSummary } from '../../lib/chatCommands'

interface CommandAutocompleteProps {
  matches: QuickActionSummary[]
  highlightedIndex: number
  onHover: (index: number) => void
  onPick: (label: string) => void
}

export function CommandAutocomplete({ matches, highlightedIndex, onHover, onPick }: CommandAutocompleteProps) {
  if (matches.length === 0) return null

  return (
    <ul className="absolute bottom-full left-0 mb-1 max-h-64 w-full overflow-y-auto border border-[var(--ide-border)] bg-[var(--ide-titlebar-bg)] shadow-lg">
      {matches.map((action, index) => (
        <li key={action.label}>
          <button
            type="button"
            onMouseEnter={() => onHover(index)}
            onMouseDown={(e) => {
              e.preventDefault()
              onPick(action.label)
            }}
            className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm ${
              index === highlightedIndex ? 'bg-[var(--window-accent)]/25' : ''
            }`}
          >
            <span className="font-medium text-[var(--ide-text)]">{action.label}</span>
            <span className="truncate text-xs text-[var(--ide-text-muted)]">{action.description}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
