import type { ReactNode } from 'react'

interface FinderWindowProps {
  title: string
  onClose: () => void
  children: ReactNode
}

export function FinderWindow({ title, onClose, children }: FinderWindowProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20"
      onClick={onClose}
    >
      <div
        className="flex h-[420px] w-[640px] max-w-[90vw] flex-col overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-4 py-2.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-3 w-3 rounded-full bg-neutral-400 hover:bg-neutral-500"
          />
          <span className="h-3 w-3 rounded-full bg-neutral-300" />
          <span className="h-3 w-3 rounded-full bg-neutral-300" />
          <span className="ml-2 text-sm font-medium text-neutral-600">{title}</span>
        </div>
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  )
}
