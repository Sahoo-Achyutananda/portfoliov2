import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { StatCard } from './components/StatCard'
import { Dock } from './components/Dock'
import { ProjectsWindow } from './components/ProjectsWindow'
import { ExperienceWindow } from './components/ExperienceWindow'
import { AwardsWindow } from './components/AwardsWindow'
import { ChatModal } from './components/ChatModal'
import { useWindows } from './hooks/useWindows'
import { useChatSession } from './hooks/useChatSession'

function App() {
  const { windows, openWindow, closeWindow, focusWindow, moveWindow, toggleMaximize } =
    useWindows()
  const { messages, sendMessage, isSending } = useChatSession()
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleAsk = (query: string) => {
    setIsChatOpen(true)
    void sendMessage(query)
  }

  return (
    <div className="relative flex min-h-screen flex-col gap-6 bg-white p-6 pb-24">
      <SearchBar onAsk={handleAsk} />

      <div className="flex flex-1 gap-6">
        <StatCard label="Leetcode Stats" />
        <StatCard label="Github Stats" />
      </div>

      <Dock
        onOpenProjects={() => openWindow('projects')}
        onOpenExperience={() => openWindow('experience')}
        onOpenAwards={() => openWindow('awards')}
      />

      {windows.map((win) => {
        const shared = {
          x: win.x,
          y: win.y,
          zIndex: win.zIndex,
          maximized: win.maximized,
          onClose: () => closeWindow(win.id),
          onFocus: () => focusWindow(win.id),
          onMove: (x: number, y: number) => moveWindow(win.id, x, y),
          onToggleMaximize: () => toggleMaximize(win.id),
        }

        if (win.type === 'projects') return <ProjectsWindow key={win.id} {...shared} />
        if (win.type === 'awards') return <AwardsWindow key={win.id} {...shared} />
        return <ExperienceWindow key={win.id} {...shared} />
      })}

      {isChatOpen && (
        <ChatModal
          messages={messages}
          isSending={isSending}
          onSend={sendMessage}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  )
}

export default App
