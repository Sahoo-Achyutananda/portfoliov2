import { FinderWindow } from './FinderWindow'
import { experienceText } from '../data/experience'
import type { WindowChromeProps } from '../types/window'

export function ExperienceWindow({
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
      title="experience.txt"
      x={x}
      y={y}
      zIndex={zIndex}
      maximized={maximized}
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
      onToggleMaximize={onToggleMaximize}
    >
      <pre className="whitespace-pre-wrap p-5 font-mono text-sm text-neutral-700">
        {experienceText}
      </pre>
    </FinderWindow>
  )
}
