import type { ComponentType } from 'react'
import {
  CollapsePixelIcon,
  ExpandPixelIcon,
  ExplorerPixelIcon,
  MessagePixelIcon,
  MoonPixelIcon,
  SearchPixelIcon,
  SourceControlPixelIcon,
  SunPixelIcon,
} from '../icons/pixelIcons'

interface ActivityBarButtonProps {
  icon: ComponentType<{ size?: number; className?: string }>
  label: string
  active?: boolean
  disabled?: boolean
  onClick?: () => void
}

function ActivityBarButton({ icon: Icon, label, active, disabled, onClick }: ActivityBarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={disabled ? `${label} (coming soon)` : label}
      aria-label={label}
      className={`relative flex h-12 w-12 items-center justify-center text-[var(--ide-text-muted)] hover:text-[var(--ide-text)] disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? 'text-[var(--ide-text)]' : ''
      }`}
    >
      {active && <span className="absolute bottom-1.5 left-0 top-1.5 w-0.5 bg-[var(--window-accent)]" />}
      <Icon size={20} />
    </button>
  )
}

interface ActivityBarProps {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
  isChatPanelOpen: boolean
  onToggleChat: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  isFullscreen: boolean
  onToggleFullscreen: () => void
}

export function ActivityBar({
  isSidebarOpen,
  onToggleSidebar,
  isChatPanelOpen,
  onToggleChat,
  theme,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
}: ActivityBarProps) {
  return (
    <div className="flex h-full w-12 shrink-0 flex-col items-center justify-between border-r border-[var(--ide-border)] bg-[var(--ide-activitybar-bg)] py-2">
      <div className="flex flex-col items-center">
        <ActivityBarButton
          icon={ExplorerPixelIcon}
          label="Explorer"
          active={isSidebarOpen}
          onClick={onToggleSidebar}
        />
        <ActivityBarButton icon={SearchPixelIcon} label="Search" disabled />
        <ActivityBarButton icon={SourceControlPixelIcon} label="Source Control" disabled />
        <ActivityBarButton
          icon={MessagePixelIcon}
          label="Chat"
          active={isChatPanelOpen}
          onClick={onToggleChat}
        />
      </div>
      <div className="flex flex-col items-center">
        <ActivityBarButton
          icon={theme === 'dark' ? SunPixelIcon : MoonPixelIcon}
          label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          onClick={onToggleTheme}
        />
        <ActivityBarButton
          icon={isFullscreen ? CollapsePixelIcon : ExpandPixelIcon}
          label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          onClick={onToggleFullscreen}
        />
      </div>
    </div>
  )
}
