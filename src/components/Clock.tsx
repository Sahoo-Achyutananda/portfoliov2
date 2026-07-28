import { useEffect, useState } from 'react'

export function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString([], { month: '2-digit', day: '2-digit', year: 'numeric' })

  return (
    <div className="flex flex-col items-end self-center px-1 leading-tight text-neutral-700">
      <span className="text-[11px] font-medium tabular-nums">{time}</span>
      <span className="text-[10px] tabular-nums text-neutral-500">{date}</span>
    </div>
  )
}
