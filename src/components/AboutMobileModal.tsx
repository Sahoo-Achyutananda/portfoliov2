import { useEffect } from 'react'
import { ClosePixelIcon } from './icons/pixelIcons'
import { getAge, profile } from '../data/profile'

interface AboutMobileModalProps {
  open: boolean
  onClose: () => void
}

export function AboutMobileModal({ open, onClose }: AboutMobileModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 z-40 animate-in fade-in bg-black/30" onClick={onClose} />
      <div className="fixed inset-x-4 top-[6vh] bottom-[6vh] z-50 flex flex-col animate-in fade-in zoom-in-95 overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_0_var(--window-accent)] dark:border-neutral-700 dark:bg-neutral-900">
        <div className="flex shrink-0 items-center justify-between border-b-2 border-black bg-neutral-100 px-4 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
          <span className="font-display text-[11px] text-neutral-700 dark:text-neutral-300">About Me</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-6 w-6 items-center justify-center border border-black hover:bg-red-400 dark:border-neutral-600 dark:hover:bg-red-600"
          >
            <ClosePixelIcon size={13} />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-[1.4vh] px-5 text-center">
          <h2 className="font-display text-[clamp(0.8rem,3.2vh,1rem)] leading-snug text-neutral-900 dark:text-neutral-100">
            {profile.name}
          </h2>
          <p className="text-[clamp(0.55rem,2.1vh,0.7rem)] text-neutral-500 dark:text-neutral-500">
            {getAge()} · {profile.location}
          </p>
          <p className="text-[clamp(0.6rem,2.5vh,0.8rem)] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {profile.summary}
          </p>
          <p className="text-[clamp(0.55rem,2.1vh,0.7rem)] leading-relaxed text-neutral-500 dark:text-neutral-500">
            {profile.honors}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <a
              href={`mailto:${profile.email}`}
              className="text-[clamp(0.55rem,2.1vh,0.7rem)] font-medium text-[var(--window-accent)] underline underline-offset-2"
            >
              {profile.email}
            </a>
            <a
              href={profile.website}
              target="_blank"
              rel="noreferrer"
              className="text-[clamp(0.55rem,2.1vh,0.7rem)] font-medium text-[var(--window-accent)] underline underline-offset-2"
            >
              Website
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
