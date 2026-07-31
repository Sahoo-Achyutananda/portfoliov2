import { ClosePixelIcon } from '../icons/pixelIcons'
import { getTabTitle } from './fileTreeData'
import type { EditorTab } from '../../types/editorTab'

interface TabBarProps {
  tabs: EditorTab[]
  activeId: string
  onSelect: (id: string) => void
  onClose: (id: string) => void
}

export function TabBar({ tabs, activeId, onSelect, onClose }: TabBarProps) {
  return (
    <div className="flex h-9 shrink-0 items-stretch overflow-x-auto border-b border-[var(--ide-border)] bg-[var(--ide-titlebar-bg)]">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId
        const title = getTabTitle(tab)
        return (
          <div
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(tab.id)}
            className={`group flex shrink-0 cursor-pointer items-center gap-2 border-r border-t-2 border-[var(--ide-border)] px-3 text-sm ${
              isActive
                ? 'border-t-[var(--window-accent)] bg-[var(--ide-tab-active-bg)] text-[var(--ide-text)]'
                : 'border-t-transparent bg-[var(--ide-tab-inactive-bg)] text-[var(--ide-text-muted)] hover:text-[var(--ide-text)]'
            }`}
          >
            <span className="max-w-[140px] truncate">{title}</span>
            {tab.kind !== 'welcome' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onClose(tab.id)
                }}
                aria-label={`Close ${title}`}
                className="flex h-4 w-4 items-center justify-center opacity-0 hover:text-[var(--window-accent)] group-hover:opacity-100"
              >
                <ClosePixelIcon size={10} />
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
