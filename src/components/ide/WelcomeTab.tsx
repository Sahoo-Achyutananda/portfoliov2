import { getAge, profile } from '../../data/profile'
import { socialLinks } from '../../data/socialLinks'
import { WelcomeChatInput } from './WelcomeChatInput'
import type { ChatCard, ChatWidget } from '../../types/chat'

interface WelcomeTabProps {
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
  onOpenChatPanel: () => void
}

export function WelcomeTab({
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
  onSendDirectMessage,
  onOpenChatPanel,
}: WelcomeTabProps) {
  return (
    <div className="flex h-full flex-col items-center justify-start gap-8 overflow-y-auto p-8 pt-16 text-center">
      <div className="flex flex-col items-center gap-3">
        <h1 className="font-display text-base text-[var(--ide-text)]">{profile.name}</h1>
        <p className="text-xs text-[var(--ide-text-muted)]">
          {getAge()} · {profile.location}
        </p>
        <p className="max-w-lg text-sm leading-relaxed text-[var(--ide-text)]">{profile.summary}</p>
        <p className="max-w-lg text-xs text-[var(--ide-text-muted)]">{profile.honors}</p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              title={label}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center border border-[var(--ide-border)] text-[var(--ide-text-muted)] hover:border-[var(--window-accent)] hover:text-[var(--ide-text)]"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="w-full max-w-lg">
        <WelcomeChatInput
          onSend={onSend}
          onAddCardMessage={onAddCardMessage}
          onAddWidgetMessage={onAddWidgetMessage}
          onAddTextMessage={onAddTextMessage}
          onSendDirectMessage={onSendDirectMessage}
          onSubmitted={onOpenChatPanel}
        />
      </div>
    </div>
  )
}
