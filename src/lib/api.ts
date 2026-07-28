const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

export async function sendChatMessage(message: string): Promise<string> {
  try {
    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    })
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    const data = (await res.json()) as { reply: string }
    return data.reply
  } catch {
    return `(backend unreachable) placeholder response to: "${message}"`
  }
}
