import type { ComponentType } from 'react'
import { CodePixelIcon, FilePixelIcon, ImagePixelIcon } from '../icons/pixelIcons'
import { projects } from '../../data/projects'
import { experience } from '../../data/experience'
import { awards } from '../../data/awards'
import { certificates } from '../../data/certificates'
import { paintings } from '../../data/paintings'
import type { EditorTab, GalleryCategory } from '../../types/editorTab'

type PixelIconComponent = ComponentType<{ size?: number; className?: string }>

export interface TreeFolder {
  type: 'folder'
  label: string
  children: TreeNode[]
}

export interface TreeFile {
  type: 'file'
  label: string
  icon: PixelIconComponent
  tab: EditorTab
}

export type TreeNode = TreeFolder | TreeFile

function galleryFolder(label: string, category: GalleryCategory, items: { title: string }[]): TreeFolder {
  return {
    type: 'folder',
    label,
    children: items.map((item, index) => ({
      type: 'file',
      label: item.title,
      icon: ImagePixelIcon,
      tab: { id: `gallery:${category}`, kind: 'gallery', category, index },
    })),
  }
}

export const FILE_TREE: TreeNode[] = [
  {
    type: 'folder',
    label: 'Projects',
    children: projects.map(
      (p, i): TreeFile => ({
        type: 'file',
        label: p.title,
        icon: CodePixelIcon,
        tab: { id: `project:${i}`, kind: 'project', projectIndex: i },
      }),
    ),
  },
  {
    type: 'folder',
    label: 'Experience',
    children: experience.map(
      (group, gi): TreeFolder => ({
        type: 'folder',
        label: group.category,
        children: group.entries.map(
          (entry, ei): TreeFile => ({
            type: 'file',
            label: entry.title,
            icon: FilePixelIcon,
            tab: { id: `experience:${gi}-${ei}`, kind: 'experience', entryKey: `${gi}-${ei}` },
          }),
        ),
      }),
    ),
  },
  galleryFolder('Awards', 'awards', awards),
  galleryFolder('Certificates', 'certificates', certificates),
  galleryFolder('Paintings', 'paintings', paintings),
  {
    type: 'file',
    label: 'Resume.pdf',
    icon: FilePixelIcon,
    tab: { id: 'resume', kind: 'resume' },
  },
]

const GALLERY_TITLES: Record<GalleryCategory, string> = {
  awards: 'Awards',
  certificates: 'Certificates',
  paintings: 'Paintings',
}

export function getTabTitle(tab: EditorTab): string {
  if (tab.kind === 'welcome') return 'Welcome'
  if (tab.kind === 'resume') return 'Resume.pdf'
  if (tab.kind === 'project') return projects[tab.projectIndex]?.title ?? 'Project'
  if (tab.kind === 'experience') {
    const [gi, ei] = tab.entryKey.split('-').map(Number)
    return experience[gi]?.entries[ei]?.title ?? 'Experience'
  }
  return GALLERY_TITLES[tab.category]
}
