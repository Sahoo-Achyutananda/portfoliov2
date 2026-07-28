import { Award, FileText, Folder, Gamepad2, Terminal as TerminalIcon } from 'lucide-react'
import type { ComponentType } from 'react'
import { Clock } from './Clock'

interface DockIconProps {
  label: string
  icon: ComponentType<{ size?: number; className?: string }>
  onClick?: () => void
  disabled?: boolean
}

function DockIcon({ label, icon: Icon, onClick, disabled }: DockIconProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={disabled ? `${label} (coming soon)` : label}
      className="group flex flex-col items-center gap-1 disabled:cursor-not-allowed"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center border-2 border-black bg-neutral-900 text-white transition-transform duration-150 ease-out ${
          disabled ? 'opacity-40' : 'group-hover:-translate-y-1.5 group-hover:scale-125'
        }`}
      >
        <Icon size={18} />
      </span>
      <span
        className={`whitespace-nowrap font-display text-[7px] leading-[1.4] text-neutral-700 ${disabled ? 'opacity-40' : ''}`}
      >
        {label}
      </span>
    </button>
  )
}

interface DockProps {
  onOpenProjects: () => void
  onOpenExperience: () => void
  onOpenAwards: () => void
}

export function Dock({ onOpenProjects, onOpenExperience, onOpenAwards }: DockProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid w-full grid-cols-[1fr_auto_1fr] items-end gap-4 border-t-4 border-black bg-neutral-100 px-6 py-2.5">
      <div />

      <div className="flex items-end gap-3">
        <DockIcon label="Projects" icon={Folder} onClick={onOpenProjects} />
        <DockIcon label="experience.txt" icon={FileText} onClick={onOpenExperience} />
        <DockIcon label="Awards" icon={Award} onClick={onOpenAwards} />
      </div>

      <div className="flex items-end justify-end gap-3">
        <DockIcon label="Snake Game" icon={Gamepad2} disabled />
        <DockIcon label="Terminal" icon={TerminalIcon} disabled />
        <Clock />
      </div>
    </div>
  )
}
