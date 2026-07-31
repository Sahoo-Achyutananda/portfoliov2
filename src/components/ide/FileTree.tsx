import { useState } from 'react'
import { ChevronDownPixelIcon, ChevronRightPixelIcon, FolderPixelIcon } from '../icons/pixelIcons'
import type { TreeNode } from './fileTreeData'
import type { EditorTab } from '../../types/editorTab'

interface FileTreeProps {
  nodes: TreeNode[]
  activeTabId: string
  onOpenTab: (tab: EditorTab) => void
}

const DEFAULT_EXPANDED = new Set(['/Projects', '/Experience'])

export function FileTree({ nodes, activeTabId, onOpenTab }: FileTreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(DEFAULT_EXPANDED)

  const toggle = (path: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  return (
    <ul className="py-1">
      <TreeNodes
        nodes={nodes}
        path=""
        depth={0}
        expanded={expanded}
        onToggle={toggle}
        activeTabId={activeTabId}
        onOpenTab={onOpenTab}
      />
    </ul>
  )
}

interface TreeNodesProps {
  nodes: TreeNode[]
  path: string
  depth: number
  expanded: Set<string>
  onToggle: (path: string) => void
  activeTabId: string
  onOpenTab: (tab: EditorTab) => void
}

function TreeNodes({ nodes, path, depth, expanded, onToggle, activeTabId, onOpenTab }: TreeNodesProps) {
  return (
    <>
      {nodes.map((node) => {
        const nodePath = `${path}/${node.label}`

        if (node.type === 'folder') {
          const isOpen = expanded.has(nodePath)
          return (
            <li key={nodePath}>
              <button
                type="button"
                onClick={() => onToggle(nodePath)}
                style={{ paddingLeft: 8 + depth * 14 }}
                className="flex w-full items-center gap-1.5 py-1.5 pr-2 text-left font-display text-[11px] text-[var(--ide-text)] hover:bg-black/5 dark:hover:bg-white/5"
              >
                {isOpen ? <ChevronDownPixelIcon size={11} /> : <ChevronRightPixelIcon size={11} />}
                <FolderPixelIcon size={13} />
                <span className="truncate">{node.label}</span>
              </button>
              {isOpen && (
                <ul>
                  <TreeNodes
                    nodes={node.children}
                    path={nodePath}
                    depth={depth + 1}
                    expanded={expanded}
                    onToggle={onToggle}
                    activeTabId={activeTabId}
                    onOpenTab={onOpenTab}
                  />
                </ul>
              )}
            </li>
          )
        }

        const isActive = node.tab.id === activeTabId
        const Icon = node.icon
        return (
          <li key={nodePath}>
            <button
              type="button"
              onClick={() => onOpenTab(node.tab)}
              style={{ paddingLeft: 8 + (depth + 1) * 14 }}
              className={`flex w-full items-center gap-1.5 py-1.5 pr-2 text-left font-display text-[11px] ${
                isActive
                  ? 'bg-[var(--window-accent)]/25 text-[var(--ide-text)]'
                  : 'text-[var(--ide-text-muted)] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <Icon size={13} />
              <span className="truncate">{node.label}</span>
            </button>
          </li>
        )
      })}
    </>
  )
}
