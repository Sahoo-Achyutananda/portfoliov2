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
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0]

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
        <ul className="w-48 shrink-0 space-y-1 border-r border-neutral-200 p-2">
          {projects.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => setSelectedId(project.id)}
                className={`w-full truncate rounded-md px-2 py-1.5 text-left text-sm ${
                  project.id === selectedId
                    ? 'bg-neutral-800 text-white'
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                {project.fileName}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex-1 p-5">
          <h3 className="mb-3 text-sm font-semibold text-neutral-800">
            {selected.fileName}
          </h3>
          <p className="mb-4 text-sm text-neutral-600">{selected.description}</p>
          <a
            href={selected.link}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-neutral-900 underline underline-offset-2"
          >
            View link
          </a>
        </div>
      </div>
    </FinderWindow>
  )
}
