interface StatCardProps {
  label: string
}

export function StatCard({ label }: StatCardProps) {
  return (
    <div className="flex h-40 flex-1 items-center justify-center rounded-2xl bg-neutral-400 text-neutral-800">
      {label}
    </div>
  )
}
