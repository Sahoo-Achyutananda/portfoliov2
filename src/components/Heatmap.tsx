interface HeatmapProps {
  data: Record<string, number>
  weeks?: number
}

export function Heatmap({ data, weeks = 24 }: HeatmapProps) {
  const countByDay = new Map<string, number>()
  for (const [timestamp, count] of Object.entries(data)) {
    const date = new Date(Number(timestamp) * 1000)
    countByDay.set(date.toDateString(), count)
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const end = new Date(today)
  end.setDate(today.getDate() + (6 - today.getDay())) // Saturday of the current week
  const start = new Date(end)
  start.setDate(end.getDate() - (weeks * 7 - 1))

  const days: { date: Date; count: number }[] = []
  for (let i = 0; i < weeks * 7; i++) {
    const date = new Date(start)
    date.setDate(start.getDate() + i)
    days.push({ date, count: countByDay.get(date.toDateString()) ?? 0 })
  }

  const maxCount = Math.max(1, ...days.map((d) => d.count))

  const levelClass = (count: number) => {
    if (count === 0) return 'bg-neutral-200 dark:bg-neutral-700'
    const ratio = count / maxCount
    if (ratio > 0.75) return 'bg-[var(--window-accent)]/100'
    if (ratio > 0.5) return 'bg-[var(--window-accent)]/75'
    if (ratio > 0.25) return 'bg-[var(--window-accent)]/50'
    return 'bg-[var(--window-accent)]/30'
  }

  const columns: { date: Date; count: number }[][] = []
  for (let i = 0; i < days.length; i += 7) {
    columns.push(days.slice(i, i + 7))
  }

  return (
    <div className="flex w-full justify-between gap-[3px] overflow-hidden">
      {columns.map((column, i) => (
        <div key={i} className="flex flex-1 flex-col gap-[3px]">
          {column.map((day, j) => {
            const isToday = day.date.getTime() === today.getTime()
            return (
              <div
                key={j}
                title={`${day.date.toDateString()}: ${day.count} submission${day.count === 1 ? '' : 's'}${isToday ? ' (today)' : ''}`}
                className={`aspect-square w-full border ${
                  isToday
                    ? 'border-2 border-[var(--window-accent)]'
                    : 'border-black/10 dark:border-white/10'
                } ${levelClass(day.count)}`}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
