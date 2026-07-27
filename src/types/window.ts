export type AppWindowType = 'projects' | 'experience' | 'awards'

export interface WindowInstance {
  id: string
  type: AppWindowType
  x: number
  y: number
  zIndex: number
}
