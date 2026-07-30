export type AppWindowType =
  | 'about'
  | 'chat'
  | 'projects'
  | 'experience'
  | 'awards'
  | 'certificates'
  | 'paintings'
  | 'resume'

export interface WindowInstance {
  id: string
  type: AppWindowType
  x: number
  y: number
  zIndex: number
  maximized: boolean
}

export interface WindowChromeProps {
  x: number
  y: number
  zIndex: number
  maximized: boolean
  onClose: () => void
  onFocus: () => void
  onMove: (x: number, y: number) => void
  onToggleMaximize: () => void
}
