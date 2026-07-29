import { useState } from 'react'
import { FinderWindow } from './FinderWindow'
import { experience } from '../data/experience'
import type { WindowChromeProps } from '../types/window'

const flatEntries = experience.flatMap((group, groupIndex) =>
  group.entries.map((entry, entryIndex) => ({
    ...entry,
    category: group.category,
    key: `${groupIndex}-${entryIndex}`,
  })),
)

export function ExperienceWindow({
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: WindowChromeProps) {
  const [selectedKey, setSelectedKey] = useState(flatEntries[0]?.key)
  const selected = flatEntries.find((entry) => entry.key === selectedKey) ?? flatEntries[0]

  return (
    <FinderWindow
      title="Experience"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full">
        <div className="w-52 shrink-0 space-y-3 overflow-y-auto border-r-2 border-black p-2 dark:border-neutral-700">
          {experience.map((group) => (
            <div key={group.category}>
              <p className="px-2 py-1 font-display text-[11px] text-neutral-500 dark:text-neutral-500">
                {group.category.toUpperCase()}
              </p>
              <ul className="space-y-1">
                {group.entries.map((entry, entryIndex) => {
                  const key = `${experience.indexOf(group)}-${entryIndex}`
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => setSelectedKey(key)}
                        className={`w-full truncate px-2 py-1.5 text-left text-sm ${
                          key === selectedKey
                            ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                            : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
                        }`}
                      >
                        {entry.title}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {selected && (
          <div className="flex-1 overflow-y-auto p-5">
            <h3 className="font-display text-[13px] text-neutral-900 dark:text-neutral-100">
              {selected.title}
            </h3>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              {selected.duration}
              {selected.location ? ` · ${selected.location}` : ''}
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
              {selected.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </FinderWindow>
  )
}
