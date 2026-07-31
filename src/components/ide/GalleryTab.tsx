import { useState } from 'react'
import { ImageLightbox } from '../ImageLightbox'

export interface GalleryItem {
  title: string
  description?: string
  src?: string
}

interface GalleryTabProps {
  title: string
  items: GalleryItem[]
  index: number
  onIndexChange: (index: number) => void
}

export function GalleryTab({ title, items, index, onIndexChange }: GalleryTabProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const current = items[index]

  const goPrev = () => onIndexChange((index - 1 + items.length) % items.length)
  const goNext = () => onIndexChange((index + 1) % items.length)

  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center gap-4 p-5">
      <div className="flex w-full min-h-0 flex-1 items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label={`Previous ${title.toLowerCase()}`}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--ide-border)] bg-[var(--ide-titlebar-bg)] text-[var(--ide-text)] hover:brightness-125"
        >
          &#8592;
        </button>

        <div className="flex h-full min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden border border-[var(--ide-border)] bg-[var(--ide-titlebar-bg)]">
          {current.src ? (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={`Enlarge ${current.title}`}
              className="flex h-full w-full cursor-zoom-in items-center justify-center"
            >
              <img src={current.src} alt={current.title} className="max-h-full max-w-full object-contain" />
            </button>
          ) : (
            <span className="text-sm text-[var(--ide-text-muted)]">{current.title} image placeholder</span>
          )}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={`Next ${title.toLowerCase()}`}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--ide-border)] bg-[var(--ide-titlebar-bg)] text-[var(--ide-text)] hover:brightness-125"
        >
          &#8594;
        </button>
      </div>

      <div className="text-center">
        <h3 className="font-display text-[13px] text-[var(--ide-text)]">{current.title}</h3>
        {current.description && (
          <p className="mt-1 text-sm text-[var(--ide-text-muted)]">{current.description}</p>
        )}
        <p className="mt-2 text-xs text-[var(--ide-text-muted)]">
          {index + 1} / {items.length}
        </p>
      </div>

      {current.src && isLightboxOpen && (
        <ImageLightbox src={current.src} alt={current.title} onClose={() => setIsLightboxOpen(false)} />
      )}
    </div>
  )
}
