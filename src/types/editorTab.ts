export type GalleryCategory = 'awards' | 'certificates' | 'paintings'

export type EditorTab =
  | { id: 'welcome'; kind: 'welcome' }
  | { id: 'resume'; kind: 'resume' }
  | { id: `project:${number}`; kind: 'project'; projectIndex: number }
  | { id: `experience:${string}`; kind: 'experience'; entryKey: string }
  | { id: `gallery:${GalleryCategory}`; kind: 'gallery'; category: GalleryCategory; index: number }
