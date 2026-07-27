import { FinderWindow } from './FinderWindow'
import { experienceText } from '../data/experience'

interface ExperienceWindowProps {
  x: number
  y: number
  zIndex: number
  onClose: () => void
  onFocus: () => void
  onMove: (x: number, y: number) => void
}

export function ExperienceWindow({ x, y, zIndex, onClose, onFocus, onMove }: ExperienceWindowProps) {
  return (
    <FinderWindow
      title="experience.txt"
      x={x}
      y={y}
      zIndex={zIndex}
      onClose={onClose}
      onFocus={onFocus}
      onMove={onMove}
    >
      <pre className="whitespace-pre-wrap p-5 font-mono text-sm text-neutral-700">
        {experienceText}
      </pre>
    </FinderWindow>
  )
}
