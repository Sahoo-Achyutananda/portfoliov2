import { useEffect, useState } from 'react'
import { ActivityBar } from './ActivityBar'
import { Sidebar } from './Sidebar'
import { TabBar } from './TabBar'
import { EditorPane } from './EditorPane'
import { TerminalPanel } from './TerminalPanel'
import { ChatDock } from './ChatDock'
import { StatusBar } from './StatusBar'
import { useEditorTabs } from '../../hooks/useEditorTabs'
import type { ChatCard, ChatMessage, ChatWidget } from '../../types/chat'

interface IdeDesktopProps {
  messages: ChatMessage[]
  isSending: boolean
  sendMessage: (text: string) => void
  addCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  addWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  addTextMessage: (userLabel: string, reply: string) => void
  sendDirectMessage: (text: string) => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
  isFullscreen: boolean
  toggleFullscreen: () => void
}

export function IdeDesktop({
  messages,
  isSending,
  sendMessage,
  addCardMessage,
  addWidgetMessage,
  addTextMessage,
  sendDirectMessage,
  theme,
  toggleTheme,
  isFullscreen,
  toggleFullscreen,
}: IdeDesktopProps) {
  const { tabs, activeId, activeTab, openTab, closeTab, setActiveId } = useEditorTabs()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isChatPanelOpen, setIsChatPanelOpen] = useState(true)
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === '`' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setIsTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden">
      <div className="flex min-h-0 flex-1">
        <ActivityBar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          isChatPanelOpen={isChatPanelOpen}
          onToggleChat={() => setIsChatPanelOpen((prev) => !prev)}
          theme={theme}
          onToggleTheme={toggleTheme}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        {isSidebarOpen && <Sidebar activeTabId={activeId} onOpenTab={openTab} />}

        <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-[var(--ide-editor-bg)]">
          <TabBar tabs={tabs} activeId={activeId} onSelect={setActiveId} onClose={closeTab} />
          <div className="min-h-0 flex-1">
            <EditorPane
              tab={activeTab}
              onOpenTab={openTab}
              onSend={sendMessage}
              onAddCardMessage={addCardMessage}
              onAddWidgetMessage={addWidgetMessage}
              onAddTextMessage={addTextMessage}
              onSendDirectMessage={sendDirectMessage}
              onOpenChatPanel={() => setIsChatPanelOpen(true)}
            />
          </div>
          {isTerminalOpen && <TerminalPanel />}
        </div>

        <ChatDock
          open={isChatPanelOpen}
          onClose={() => setIsChatPanelOpen(false)}
          messages={messages}
          isSending={isSending}
          onSend={sendMessage}
          onAddCardMessage={addCardMessage}
          onAddWidgetMessage={addWidgetMessage}
          onAddTextMessage={addTextMessage}
          onSendDirectMessage={sendDirectMessage}
        />
      </div>

      <StatusBar isTerminalOpen={isTerminalOpen} onToggleTerminal={() => setIsTerminalOpen((prev) => !prev)} />
    </div>
  )
}
