import { useState } from 'react'
import { ImageLightbox } from './ImageLightbox'
import type { ChatCard } from '../types/chat'

interface ChatCardCarouselProps {
  cards: ChatCard[]
}

export function ChatCardCarousel({ cards }: ChatCardCarouselProps) {
  const [index, setIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const card = cards[index]
  const hasMultiple = cards.length > 1

  const goPrev = () => setIndex((i) => (i - 1 + cards.length) % cards.length)
  const goNext = () => setIndex((i) => (i + 1) % cards.length)

  return (
    <div className="mt-2 flex w-full items-stretch gap-2">
      {hasMultiple && (
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous"
          className="flex w-7 shrink-0 items-center justify-center border-2 border-black bg-neutral-200 text-neutral-700 hover:bg-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
        >
          &#8592;
        </button>
      )}

      <div className="min-w-0 flex-1 border-2 border-black bg-white p-3 dark:border-neutral-700 dark:bg-neutral-900">
        {card.image && (
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`Enlarge ${card.title}`}
            className="mb-2 flex h-64 w-full cursor-zoom-in items-center justify-center overflow-hidden border-2 border-black bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800"
          >
            <img
              src={card.image}
              alt={card.title}
              className="max-h-full max-w-full object-contain"
            />
          </button>
        )}
        {card.image && isLightboxOpen && (
          <ImageLightbox src={card.image} alt={card.title} onClose={() => setIsLightboxOpen(false)} />
        )}

        <h4 className="font-display text-[11px] text-neutral-900 dark:text-neutral-100">
          {card.title}
        </h4>

        {card.subtitle && (
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{card.subtitle}</p>
        )}

        {card.description && (
          <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
            {card.description}
          </p>
        )}

        {card.link && (
          <a
            href={card.link}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-sm font-medium text-[var(--window-accent)] underline underline-offset-2"
          >
            {card.linkLabel ?? 'View'}
          </a>
        )}

        {hasMultiple && (
          <p className="mt-2 text-right text-xs text-neutral-400 dark:text-neutral-500">
            {index + 1} / {cards.length}
          </p>
        )}
      </div>

      {hasMultiple && (
        <button
          type="button"
          onClick={goNext}
          aria-label="Next"
          className="flex w-7 shrink-0 items-center justify-center border-2 border-black bg-neutral-200 text-neutral-700 hover:bg-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
        >
          &#8594;
        </button>
      )}
    </div>
  )
}
