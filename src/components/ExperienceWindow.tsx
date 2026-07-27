import { FinderWindow } from './FinderWindow'
import { experienceText } from '../data/experience'

interface ExperienceWindowProps {
  onClose: () => void
}

export function ExperienceWindow({ onClose }: ExperienceWindowProps) {
  return (
    <FinderWindow title="experience.txt" onClose={onClose}>
      <pre className="whitespace-pre-wrap p-5 font-mono text-sm text-neutral-700">
        {experienceText}
      </pre>
    </FinderWindow>
  )
}
