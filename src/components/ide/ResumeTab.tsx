import { useState } from 'react'

const RESUME_PATH = '/RESUME_ACHYUTANANDA_SAHOO.pdf'
const ZOOM_STEP = 0.15
const MIN_ZOOM = 0.5
const MAX_ZOOM = 2.5

export function ResumeTab() {
  const [zoom, setZoom] = useState(1)

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--ide-border)] px-3 py-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
            aria-label="Zoom out"
            className="flex h-7 w-7 items-center justify-center border border-[var(--ide-border)] text-sm font-bold text-[var(--ide-text)] hover:brightness-125"
          >
            −
          </button>
          <span className="w-12 text-center text-xs text-[var(--ide-text-muted)]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
            aria-label="Zoom in"
            className="flex h-7 w-7 items-center justify-center border border-[var(--ide-border)] text-sm font-bold text-[var(--ide-text)] hover:brightness-125"
          >
            +
          </button>
        </div>
        <a
          href={RESUME_PATH}
          download
          className="border border-[var(--window-accent)] bg-[var(--window-accent)] px-3 py-1 text-xs font-medium text-[var(--window-accent-foreground)] hover:brightness-90"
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
  )
}
