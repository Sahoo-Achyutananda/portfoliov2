import { useEffect, useState } from 'react'
import { BootScreen } from './components/BootScreen'
import { MobileChatView } from './components/MobileChatView'
import { AboutMobileModal } from './components/AboutMobileModal'
import { IdeDesktop } from './components/ide/IdeDesktop'
import { useChatSession } from './hooks/useChatSession'
import { useTheme } from './hooks/useTheme'
import { useFullscreen } from './hooks/useFullscreen'
import { useIsMobile } from './hooks/useIsMobile'

function App() {
  const {
    messages,
    sendMessage,
    addCardMessage,
    addWidgetMessage,
    addTextMessage,
    sendDirectMessage,
    isSending,
  } = useChatSession()
  const { theme, toggleTheme } = useTheme()
  const { isFullscreen, toggleFullscreen } = useFullscreen()
  const isMobile = useIsMobile()
  const [isBooting, setIsBooting] = useState(true)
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
          onSendDirectMessage={sendDirectMessage}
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
    <>
      <IdeDesktop
        messages={messages}
        isSending={isSending}
        sendMessage={sendMessage}
        addCardMessage={addCardMessage}
        addWidgetMessage={addWidgetMessage}
        addTextMessage={addTextMessage}
        sendDirectMessage={sendDirectMessage}
        theme={theme}
        toggleTheme={toggleTheme}
        isFullscreen={isFullscreen}
        toggleFullscreen={toggleFullscreen}
      />
      {isBooting && <BootScreen />}
    </>
  )
}

export default App
