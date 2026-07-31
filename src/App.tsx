import { useEffect, useState } from 'react'
import { Dock } from './components/Dock'
import { DesktopIcons } from './components/DesktopIcons'
import { AboutWindow } from './components/AboutWindow'
import { ProjectsWindow } from './components/ProjectsWindow'
import { ExperienceWindow } from './components/ExperienceWindow'
import { GalleryWindow } from './components/GalleryWindow'
import { ResumeWindow } from './components/ResumeWindow'
import { BootScreen } from './components/BootScreen'
import { MobileChatView } from './components/MobileChatView'
import { WidgetsPanel } from './components/WidgetsPanel'
import { ChatPanel } from './components/ChatPanel'
import { AboutDesktopCard } from './components/AboutDesktopCard'
import { AboutMobileModal } from './components/AboutMobileModal'
import { useWindows } from './hooks/useWindows'
import { useChatSession } from './hooks/useChatSession'
import { useTheme } from './hooks/useTheme'
import { useFullscreen } from './hooks/useFullscreen'
import { useIsMobile } from './hooks/useIsMobile'
import { awards } from './data/awards'
import { certificates } from './data/certificates'
import { paintings } from './data/paintings'

const ABOUT_WINDOW_SIZE = { width: 640, height: 420 }

function getCenteredPosition() {
  return {
    x: Math.max(0, (window.innerWidth - ABOUT_WINDOW_SIZE.width) / 2),
    y: Math.max(0, (window.innerHeight - ABOUT_WINDOW_SIZE.height) / 2),
  }
}

function App() {
  const { windows, openWindow, closeWindow, focusWindow, moveWindow, toggleMaximize } =
    useWindows()
  const { messages, sendMessage, addCardMessage, addWidgetMessage, addTextMessage, isSending } =
    useChatSession()
  const { theme, toggleTheme } = useTheme()
  const { isFullscreen, toggleFullscreen } = useFullscreen()
  const isMobile = useIsMobile()
  const [isBooting, setIsBooting] = useState(true)
  const [isChatOpen, setIsChatOpen] = useState(true)
  const [isWidgetsOpen, setIsWidgetsOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsBooting(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (isMobile) {
    return (
      <>
        <MobileChatView
          messages={messages}
          isSending={isSending}
          onSend={sendMessage}
          onAddCardMessage={addCardMessage}
          onAddWidgetMessage={addWidgetMessage}
          onAddTextMessage={addTextMessage}
          onOpenAbout={() => setIsAboutOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
        <AboutMobileModal open={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
        {isBooting && <BootScreen />}
      </>
    )
  }

  return (
    <div className="relative flex min-h-screen flex-col gap-6 bg-white p-6 pb-24 dark:bg-neutral-950">
      <div className="flex-1" />

      <AboutDesktopCard />
      <DesktopIcons onOpen={openWindow} />

      <Dock
        onOpenAbout={() => openWindow('about', getCenteredPosition())}
        onToggleWidgets={() => setIsWidgetsOpen((prev) => !prev)}
        isWidgetsOpen={isWidgetsOpen}
        onToggleChat={() => setIsChatOpen((prev) => !prev)}
        isChatOpen={isChatOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <WidgetsPanel open={isWidgetsOpen} onClose={() => setIsWidgetsOpen(false)} />
      <ChatPanel
        open={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        messages={messages}
        isSending={isSending}
        onSend={sendMessage}
        onAddCardMessage={addCardMessage}
        onAddWidgetMessage={addWidgetMessage}
        onAddTextMessage={addTextMessage}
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

        if (win.type === 'about') return <AboutWindow key={win.id} {...shared} />
        if (win.type === 'projects') return <ProjectsWindow key={win.id} {...shared} />
        if (win.type === 'experience') return <ExperienceWindow key={win.id} {...shared} />
        if (win.type === 'resume') return <ResumeWindow key={win.id} {...shared} />
        if (win.type === 'certificates')
          return <GalleryWindow key={win.id} title="Certificates" items={certificates} {...shared} />
        if (win.type === 'paintings')
          return <GalleryWindow key={win.id} title="Paintings" items={paintings} {...shared} />
        return <GalleryWindow key={win.id} title="Awards" items={awards} {...shared} />
      })}

      {isBooting && <BootScreen />}
    </div>
  )
}

export default App
