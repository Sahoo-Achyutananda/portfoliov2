import { Folder, Image } from 'lucide-react'
import type { ComponentType } from 'react'
import type { AppWindowType } from '../types/window'

interface DesktopIconProps {
  label: string
  icon: ComponentType<{ size?: number; className?: string }>
  onClick: () => void
}

function DesktopIcon({ label, icon: Icon, onClick }: DesktopIconProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="flex w-20 flex-col items-center gap-1.5 px-1 py-2 hover:bg-black/5 dark:hover:bg-white/10"
    >
      <span className="flex h-12 w-12 items-center justify-center border-2 border-[var(--window-accent)] dark:bg-neutral-900 text-white">
        <Icon size={22} className="dark:text-neutral-300 text-neutral-900" />
      </span>
      <span className="whitespace-nowrap font-display text-[10px] leading-[1.4] text-neutral-700 dark:text-neutral-300">
        {label}
      </span>
    </button>
  )
}

const ITEMS: {
  type: AppWindowType
  label: string
  icon: ComponentType<{ size?: number; className?: string }>
}[] = [
  { type: 'projects', label: 'Projects', icon: Folder },
  { type: 'experience', label: 'Experience', icon: Folder },
  { type: 'awards', label: 'Awards', icon: Image },
  { type: 'certificates', label: 'Certificates', icon: Image },
  { type: 'paintings', label: 'Paintings', icon: Image },
]

interface DesktopIconsProps {
  onOpen: (type: AppWindowType) => void
}

export function DesktopIcons({ onOpen }: DesktopIconsProps) {
  return (
    <div className="absolute left-6 top-6 z-0 flex flex-col gap-2">
      {ITEMS.map(({ type, label, icon }) => (
        <DesktopIcon key={type} label={label} icon={icon} onClick={() => onOpen(type)} />
      ))}
    </div>
  )
}
