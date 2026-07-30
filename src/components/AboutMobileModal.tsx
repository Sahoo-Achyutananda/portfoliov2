import { useEffect } from 'react'
import { ClosePixelIcon } from './icons/pixelIcons'
import { profile } from '../data/profile'
import { socialLinks } from '../data/socialLinks'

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
      <div className="fixed inset-x-4 top-[20vh] bottom-[20vh] z-50 flex flex-col animate-in fade-in zoom-in-95 overflow-hidden border-2 border-black bg-neutral-900 shadow-[6px_6px_0_0_var(--window-accent)]">
        <div className="flex shrink-0 items-center justify-between border-b-2 border-black bg-neutral-900 px-4 py-2.5">
          <span className="font-display text-[11px] text-white">About Me</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-6 w-6 items-center justify-center border border-white hover:bg-red-500"
          >
            <ClosePixelIcon size={13} className="text-white" />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-[1.6vh] px-5 text-center">
          <h2 className="font-display text-[clamp(0.8rem,3.2vh,1rem)] leading-snug text-white">
            {profile.name}
          </h2>
          <p className="text-[clamp(0.6rem,2.5vh,0.8rem)] leading-relaxed text-white">
            {profile.currentStatus}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="flex h-9 w-9 items-center justify-center bg-[var(--window-accent)] text-white hover:brightness-90"
              >
                <Icon size={15} className="text-white" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
