import { useState } from 'react'
import { FinderWindow } from './FinderWindow'
import { projects } from '../data/projects'
import type { WindowChromeProps } from '../types/window'

export function ProjectsWindow({
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: WindowChromeProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selected = projects[selectedIndex]

  return (
    <FinderWindow
      title="Projects"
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
        <ul className="w-52 shrink-0 space-y-1 overflow-y-auto border-r-2 border-black p-2 dark:border-neutral-700">
          {projects.map((project, index) => (
            <li key={project.title}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`w-full truncate px-2 py-1.5 text-left text-sm ${
                  index === selectedIndex
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'
                }`}
              >
                {project.title}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex-1 overflow-y-auto p-5">
          <h3 className="font-display text-[13px] text-neutral-900 dark:text-neutral-100">
            {selected.title}
          </h3>

          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            {selected.tech}
            {selected.association ? ` · ${selected.association}` : ''}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
            {selected.description}
          </p>

          {selected.special && (
            <div className="mt-4 flex flex-wrap gap-2">
              {selected.special.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-black px-2 py-1 text-xs text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 flex gap-4">
            {selected.github && (
              <a
                href={selected.github}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-neutral-900 underline underline-offset-2 dark:text-neutral-100"
              >
                GitHub
              </a>
            )}
            {selected.demo && (
              <a
                href={selected.demo}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-neutral-900 underline underline-offset-2 dark:text-neutral-100"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </FinderWindow>
  )
}
