import { Gamepad2, MessageCircle, Moon, Sun, Terminal as TerminalIcon, User } from 'lucide-react'
import type { ComponentType } from 'react'
import { socialLinks } from '../data/socialLinks'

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
        className={`flex h-9 w-9 items-center justify-center border-2 border-black bg-neutral-900 text-white dark:border-neutral-700 ${
          disabled ? 'opacity-40' : 'group-hover:bg-neutral-700'
        }`}
      >
        <Icon size={18} />
      </span>
      <span
        className={`whitespace-nowrap font-display text-[11px] leading-[1.4] text-neutral-700 dark:text-neutral-300 ${disabled ? 'opacity-40' : ''}`}
      >
        {label}
      </span>
    </button>
  )
}

function SocialIcon({ label, href, icon: Icon }: { label: string; href: string; icon: ComponentType<{ size?: number }> }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      title={label}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center border-2 border-black bg-neutral-900 text-white hover:bg-neutral-700 dark:border-neutral-700"
    >
      <Icon size={16} />
    </a>
  )
}

interface DockProps {
  onOpenAbout: () => void
  onOpenChat: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export function Dock({ onOpenAbout, onOpenChat, theme, onToggleTheme }: DockProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid w-full grid-cols-[1fr_auto_1fr] items-end gap-4 border-t-4 border-black bg-neutral-100 px-6 py-2.5 dark:border-neutral-700 dark:bg-neutral-900">
      <div className="flex items-end gap-3">
        <DockIcon label="About Me" icon={User} onClick={onOpenAbout} />
        <DockIcon label="Chat" icon={MessageCircle} onClick={onOpenChat} />
      </div>

      <div className="flex items-end gap-3">
        {socialLinks.map((link) => (
          <SocialIcon key={link.label} label={link.label} href={link.href} icon={link.icon} />
        ))}
      </div>

      <div className="flex items-end justify-end gap-3">
        <DockIcon label="Snake Game" icon={Gamepad2} disabled />
        <DockIcon label="Terminal" icon={TerminalIcon} disabled />
        <DockIcon
          label={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          icon={theme === 'dark' ? Sun : Moon}
          onClick={onToggleTheme}
        />
      </div>
    </div>
  )
}
