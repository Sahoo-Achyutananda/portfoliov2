export function BootScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-black">
      <p className="font-display text-sm text-white">LOADING OS...</p>
      <div className="h-2 w-64 overflow-hidden border-2 border-white">
        <div
          className="h-full bg-[var(--window-accent)]"
          style={{ animation: 'boot-progress 1.4s ease-out forwards' }}
        />
      </div>
    </div>
  )
}
