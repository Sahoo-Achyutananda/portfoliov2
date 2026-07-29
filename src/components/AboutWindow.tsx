import { FinderWindow } from './FinderWindow'
import { getAge, profile } from '../data/profile'
import type { WindowChromeProps } from '../types/window'

export function AboutWindow({
  x,
  y,
  zIndex,
  maximized,
  onClose,
  onFocus,
  onMove,
  onToggleMaximize,
}: WindowChromeProps) {
  return (
    <FinderWindow
      title="About Me"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
        <h2 className="font-display text-sm text-neutral-900 dark:text-neutral-100">
          {profile.name}
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-500">
          {getAge()} · {profile.location}
        </p>
        <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {profile.summary}
        </p>
        <p className="max-w-md text-xs text-neutral-500 dark:text-neutral-500">{profile.honors}</p>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="text-sm font-medium text-neutral-900 underline underline-offset-2 dark:text-neutral-100"
          >
            {profile.email}
          </a>
          <a
            href={profile.website}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-neutral-900 underline underline-offset-2 dark:text-neutral-100"
          >
            Website
          </a>
        </div>
      </div>
    </FinderWindow>
  )
}
