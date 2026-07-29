export interface ChatCard {
  title: string
  subtitle?: string
  description?: string
  link?: string
  linkLabel?: string
  image?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  cards?: ChatCard[]
}
