import { useCallback, useRef, useState } from 'react'
import type { AppWindowType, WindowInstance } from '../types/window'

let nextId = 0

export function useWindows() {
  const [windows, setWindows] = useState<WindowInstance[]>([])
  const zCounter = useRef(1)

  const openWindow = useCallback((type: AppWindowType, position?: { x: number; y: number }) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.type === type)
      if (existing) {
        return prev.filter((w) => w.id !== existing.id)
      }

      zCounter.current += 1
      const offset = (prev.length % 6) * 28
      return [
        ...prev,
        {
          id: `${type}-${nextId++}`,
          type,
          x: position?.x ?? 160 + offset,
          y: position?.y ?? 100 + offset,
          zIndex: zCounter.current,
          maximized: false,
        },
      ]
    })
  }, [])

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id))
  }, [])

  const toggleMaximize = useCallback((id: string) => {
    zCounter.current += 1
    const z = zCounter.current
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized, zIndex: z } : w)),
    )
  }, [])

  const focusWindow = useCallback((id: string) => {
    zCounter.current += 1
    const z = zCounter.current
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: z } : w)))
  }, [])

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)))
  }, [])

  return { windows, openWindow, closeWindow, focusWindow, moveWindow, toggleMaximize }
}
