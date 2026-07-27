export type AppWindowType = 'projects' | 'experience'

export interface WindowInstance {
  id: string
  type: AppWindowType
  x: number
  y: number
  zIndex: number
}
