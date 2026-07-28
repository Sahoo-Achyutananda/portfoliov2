import { useState } from 'react'
import { FinderWindow } from './FinderWindow'
import { awards } from '../data/awards'
import type { WindowChromeProps } from '../types/window'

export function AwardsWindow({
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: WindowChromeProps) {
  const [index, setIndex] = useState(0)
  const current = awards[index]

  const goPrev = () => setIndex((i) => (i - 1 + awards.length) % awards.length)
  const goNext = () => setIndex((i) => (i + 1) % awards.length)

  return (
    <FinderWindow
      title="Awards"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full flex-col items-center justify-center gap-4 p-5">
        <div className="flex w-full flex-1 items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous award"
            className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
          >
            &#8592;
          </button>

          <div className="flex h-full flex-1 items-center justify-center border-2 border-black bg-neutral-400 text-sm text-neutral-800">
            {current.title} image placeholder
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next award"
            className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
          >
            &#8594;
          </button>
        </div>

        <div className="text-center">
          <h3 className="font-display text-[10px] text-neutral-800">{current.title}</h3>
          <p className="mt-1 text-sm text-neutral-600">{current.description}</p>
          <p className="mt-2 text-xs text-neutral-400">
            {index + 1} / {awards.length}
          </p>
        </div>
      </div>
    </FinderWindow>
  )
}
