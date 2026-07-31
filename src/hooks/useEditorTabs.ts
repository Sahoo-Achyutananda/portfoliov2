import { useCallback, useState } from 'react'
import type { EditorTab } from '../types/editorTab'

const WELCOME_TAB: EditorTab = { id: 'welcome', kind: 'welcome' }

export function useEditorTabs() {
  const [tabs, setTabs] = useState<EditorTab[]>([WELCOME_TAB])
  const [activeId, setActiveId] = useState<string>(WELCOME_TAB.id)

  const openTab = useCallback((tab: EditorTab) => {
    setTabs((prev) => {
      const idx = prev.findIndex((t) => t.id === tab.id)
      if (idx === -1) return [...prev, tab]
      // Already open (e.g. re-targeting a shared gallery-category tab to a new
      // index, or re-clicking an already-open project/entry) - replace in place
      // rather than opening a duplicate.
      const next = [...prev]
      next[idx] = tab
      return next
    })
    setActiveId(tab.id)
  }, [])

  const closeTab = useCallback(
    (id: string) => {
      setTabs((prev) => {
        const idx = prev.findIndex((t) => t.id === id)
        const next = prev.filter((t) => t.id !== id)
        if (activeId === id) {
          const fallback = next[idx] ?? next[idx - 1] ?? next[0] ?? WELCOME_TAB
          setActiveId(fallback.id)
        }
        return next
      })
    },
    [activeId],
  )

  const activeTab = tabs.find((t) => t.id === activeId) ?? WELCOME_TAB

  return { tabs, activeId, activeTab, openTab, closeTab, setActiveId }
}
