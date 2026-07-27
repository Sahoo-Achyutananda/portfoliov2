interface DockButtonProps {
  label: string
  onClick?: () => void
  disabled?: boolean
}

function DockButton({ label, onClick, disabled }: DockButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={disabled ? `${label} (coming soon)` : label}
      className="flex h-11 items-center rounded-full bg-neutral-900 px-4 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-neutral-700"
    >
      {label}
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
    <div className="flex w-full items-center justify-between gap-4 rounded-2xl bg-neutral-400 px-4 py-3">
      <div className="flex items-center gap-3">
        <DockButton label="Projects" onClick={onOpenProjects} />
        <DockButton label="experience.txt" onClick={onOpenExperience} />
        <DockButton label="Awards" onClick={onOpenAwards} />
      </div>
      <div className="flex items-center gap-3">
        <DockButton label="Snake Game" disabled />
        <DockButton label="Terminal" disabled />
      </div>
    </div>
  )
}
