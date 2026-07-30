import { useState } from 'react'
import { FinderWindow } from './FinderWindow'
import { ImageLightbox } from './ImageLightbox'
import type { WindowChromeProps } from '../types/window'

export interface GalleryItem {
  title: string
  description?: string
  src?: string
}

interface GalleryWindowProps extends WindowChromeProps {
  title: string
  items: GalleryItem[]
}

export function GalleryWindow({
  title,
  items,
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: GalleryWindowProps) {
  const [index, setIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const current = items[index]

  const goPrev = () => setIndex((i) => (i - 1 + items.length) % items.length)
  const goNext = () => setIndex((i) => (i + 1) % items.length)

  return (
    <FinderWindow
      title={title}
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      width="70vw"
      height="80vh"
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full min-h-0 flex-col items-center justify-center gap-4 p-5">
        <div className="flex w-full min-h-0 flex-1 items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous ${title.toLowerCase()}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-neutral-200 text-neutral-700 hover:bg-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
          >
            &#8592;
          </button>

          <div className="flex h-full min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden border-2 border-black bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800">
            {current.src ? (
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label={`Enlarge ${current.title}`}
                className="flex h-full w-full cursor-zoom-in items-center justify-center"
              >
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-full max-w-full object-contain"
                />
              </button>
            ) : (
              <span className="text-sm text-neutral-800 dark:text-neutral-300">
                {current.title} image placeholder
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={`Next ${title.toLowerCase()}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-neutral-200 text-neutral-700 hover:bg-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
          >
            &#8594;
          </button>
        </div>

        <div className="text-center">
          <h3 className="font-display text-[13px] text-neutral-800 dark:text-neutral-100">
            {current.title}
          </h3>
          {current.description && (
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              {current.description}
            </p>
          )}
          <p className="mt-2 text-xs text-neutral-400 dark:text-neutral-500">
            {index + 1} / {items.length}
          </p>
        </div>
      </div>

      {current.src && isLightboxOpen && (
        <ImageLightbox src={current.src} alt={current.title} onClose={() => setIsLightboxOpen(false)} />
      )}
    </FinderWindow>
  )
}
