import { useCallback, useEffect, useState } from 'react'
import type { ChatCard, ChatMessage, ChatWidget } from '../types/chat'
import { sendChatMessage, sendDirectMessage } from '../lib/api'

const STORAGE_KEY = 'portfolio-chat-messages'

function loadMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ChatMessage[]) : []
  } catch {
    return []
  }
}

export function useChatSession() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages)
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  }, [messages])

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: trimmed },
    ])
    setIsSending(true)

    const { reply, cards, showQuickActions } = await sendChatMessage(trimmed)

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'assistant', content: reply, cards, showQuickActions },
    ])
    setIsSending(false)
  }, [])

  const addCardMessage = useCallback((userLabel: string, reply: string, cards: ChatCard[]) => {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: userLabel },
      { id: crypto.randomUUID(), role: 'assistant', content: reply, cards },
    ])
  }, [])

  const addWidgetMessage = useCallback((userLabel: string, reply: string, widget: ChatWidget) => {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: userLabel },
      { id: crypto.randomUUID(), role: 'assistant', content: reply, widget },
    ])
  }, [])

  const addTextMessage = useCallback((userLabel: string, reply: string) => {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: userLabel },
      { id: crypto.randomUUID(), role: 'assistant', content: reply },
    ])
  }, [])

  const sendDirectMessageToOwner = useCallback(async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: `/message ${trimmed}` },
    ])
    setIsSending(true)

    const ok = await sendDirectMessage(trimmed)

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: ok
          ? "Message sent — I'll get back to you soon!"
          : "Hmm, that didn't go through. Try emailing me directly instead.",
      },
    ])
    setIsSending(false)
  }, [])

  return {
    messages,
    sendMessage,
    addCardMessage,
    addWidgetMessage,
    addTextMessage,
    sendDirectMessage: sendDirectMessageToOwner,
    isSending,
  }
}
