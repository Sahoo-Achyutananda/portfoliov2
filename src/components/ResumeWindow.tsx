import { useState } from 'react'
import { FinderWindow } from './FinderWindow'
import type { WindowChromeProps } from '../types/window'

const RESUME_PATH = '/RESUME_ACHYUTANANDA_SAHOO.pdf'
const ZOOM_STEP = 0.15
const MIN_ZOOM = 0.5
const MAX_ZOOM = 2.5

export function ResumeWindow({
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: WindowChromeProps) {
  const [zoom, setZoom] = useState(1)

  return (
    <FinderWindow
      title="Resume.pdf"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      width="60vw"
      height="80vh"
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b-2 border-black px-3 py-2 dark:border-neutral-700">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
              aria-label="Zoom out"
              className="flex h-7 w-7 items-center justify-center border-2 border-black text-sm font-bold text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              −
            </button>
            <span className="w-12 text-center text-xs text-neutral-600 dark:text-neutral-400">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
              aria-label="Zoom in"
              className="flex h-7 w-7 items-center justify-center border-2 border-black text-sm font-bold text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              +
            </button>
          </div>
          <a
            href={RESUME_PATH}
            download
            className="border-2 border-black bg-[var(--window-accent)] px-3 py-1 text-xs font-medium text-[var(--window-accent-foreground)] hover:brightness-90 dark:border-neutral-700"
          >
            Download
          </a>
        </div>

        <div className="flex-1 overflow-hidden">
          <embed
            key={zoom}
            src={`${RESUME_PATH}#toolbar=0&zoom=${Math.round(zoom * 100)}`}
            type="application/pdf"
            className="h-full w-full"
          />
        </div>
      </div>
    </FinderWindow>
  )
}
