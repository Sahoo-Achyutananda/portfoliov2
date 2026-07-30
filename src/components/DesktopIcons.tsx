import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import { FilePixelIcon, FolderPixelIcon, ImagePixelIcon } from './icons/pixelIcons'
import type { AppWindowType } from '../types/window'

const DRAG_THRESHOLD = 4

interface DesktopIconProps {
  label: string
  icon: ComponentType<{ size?: number; className?: string }>
  x: number
  y: number
  selected: boolean
  onSelect: () => void
  onOpen: () => void
  onMove: (x: number, y: number) => void
}

function DesktopIcon({
  label,
  icon: Icon,
  x,
  y,
  selected,
  onSelect,
  onOpen,
  onMove,
}: DesktopIconProps) {
  const dragOrigin = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(
    null,
  )
  const didDrag = useRef(false)

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return
    dragOrigin.current = { pointerX: e.clientX, pointerY: e.clientY, x, y }
    didDrag.current = false
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragOrigin.current) return
    const { pointerX, pointerY, x: originX, y: originY } = dragOrigin.current
    const dx = e.clientX - pointerX
    const dy = e.clientY - pointerY
    if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) didDrag.current = true
    if (didDrag.current) onMove(originX + dx, originY + dy)
  }

  const handlePointerUp = () => {
    dragOrigin.current = null
  }

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (didDrag.current) {
      didDrag.current = false
      return
    }
    onSelect()
  }

  return (
    <button
      type="button"
      style={{ left: x, top: y }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
      onDoubleClick={onOpen}
      title={label}
      className={`absolute flex w-20 cursor-default flex-col items-center gap-1.5 px-1 py-2 ${
        selected ? 'bg-[var(--window-accent)]/30' : 'hover:bg-black/5 dark:hover:bg-white/10'
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center border-2 border-[var(--window-accent)] text-white dark:bg-neutral-900">
        <Icon size={22} className="text-neutral-900 dark:text-neutral-300" />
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
  { type: 'projects', label: 'Projects', icon: FolderPixelIcon },
  { type: 'experience', label: 'Experience', icon: FolderPixelIcon },
  { type: 'awards', label: 'Awards', icon: ImagePixelIcon },
  { type: 'certificates', label: 'Certificates', icon: ImagePixelIcon },
  { type: 'paintings', label: 'Paintings', icon: ImagePixelIcon },
  { type: 'resume', label: 'Resume.pdf', icon: FilePixelIcon },
]

const ICON_SPACING = 88

interface DesktopIconsProps {
  onOpen: (type: AppWindowType) => void
}

export function DesktopIcons({ onOpen }: DesktopIconsProps) {
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(ITEMS.map((item, i) => [item.type, { x: 0, y: i * ICON_SPACING }])),
  )
  const [selected, setSelected] = useState<AppWindowType | null>(null)

  useEffect(() => {
    const clearSelection = () => setSelected(null)
    document.addEventListener('click', clearSelection)
    return () => document.removeEventListener('click', clearSelection)
  }, [])

  return (
    <div className="absolute right-10 top-6 z-0 h-[600px] w-20">
      {ITEMS.map(({ type, label, icon }) => {
        const pos = positions[type]
        return (
          <DesktopIcon
            key={type}
            label={label}
            icon={icon}
            x={pos.x}
            y={pos.y}
            selected={selected === type}
            onSelect={() => setSelected(type)}
            onOpen={() => onOpen(type)}
            onMove={(x, y) => setPositions((prev) => ({ ...prev, [type]: { x, y } }))}
          />
        )
      })}
    </div>
  )
}
