import { WelcomeTab } from './WelcomeTab'
import { ProjectDetail } from './ProjectDetail'
import { ExperienceEntryDetail } from './ExperienceEntryDetail'
import { GalleryTab } from './GalleryTab'
import { ResumeTab } from './ResumeTab'
import { projects } from '../../data/projects'
import { experience } from '../../data/experience'
import { awards } from '../../data/awards'
import { certificates } from '../../data/certificates'
import { paintings } from '../../data/paintings'
import type { EditorTab, GalleryCategory } from '../../types/editorTab'
import type { ChatCard, ChatWidget } from '../../types/chat'

const GALLERY_ITEMS: Record<GalleryCategory, { title: string; description?: string; src?: string }[]> = {
  awards,
  certificates,
  paintings,
}

const GALLERY_TITLES: Record<GalleryCategory, string> = {
  awards: 'Awards',
  certificates: 'Certificates',
  paintings: 'Paintings',
}

interface EditorPaneProps {
  tab: EditorTab
  onOpenTab: (tab: EditorTab) => void
  onSend: (text: string) => void
  onAddCardMessage: (userLabel: string, reply: string, cards: ChatCard[]) => void
  onAddWidgetMessage: (userLabel: string, reply: string, widget: ChatWidget) => void
  onAddTextMessage: (userLabel: string, reply: string) => void
  onSendDirectMessage: (text: string) => void
  onOpenChatPanel: () => void
}

export function EditorPane({
  tab,
  onOpenTab,
  onSend,
  onAddCardMessage,
  onAddWidgetMessage,
  onAddTextMessage,
  onSendDirectMessage,
  onOpenChatPanel,
}: EditorPaneProps) {
  if (tab.kind === 'welcome') {
    return (
      <WelcomeTab
        onSend={onSend}
        onAddCardMessage={onAddCardMessage}
        onAddWidgetMessage={onAddWidgetMessage}
        onAddTextMessage={onAddTextMessage}
        onSendDirectMessage={onSendDirectMessage}
        onOpenChatPanel={onOpenChatPanel}
      />
    )
  }

  if (tab.kind === 'project') {
    const project = projects[tab.projectIndex]
    return project ? <ProjectDetail project={project} /> : null
  }

  if (tab.kind === 'experience') {
    const [gi, ei] = tab.entryKey.split('-').map(Number)
    const entry = experience[gi]?.entries[ei]
    return entry ? <ExperienceEntryDetail entry={entry} /> : null
  }

  if (tab.kind === 'resume') {
    return <ResumeTab />
  }

  return (
    <GalleryTab
      title={GALLERY_TITLES[tab.category]}
      items={GALLERY_ITEMS[tab.category]}
      index={tab.index}
      onIndexChange={(index) => onOpenTab({ ...tab, index })}
    />
  )
}
