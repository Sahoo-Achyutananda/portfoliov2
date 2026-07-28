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
    <div className="flex flex-col items-end justify-between self-stretch px-1 py-0.5 text-neutral-700">
      <span className="text-xl leading-none font-medium tabular-nums">{time}</span>
      <span className="text-xs leading-none tabular-nums text-neutral-500">{date}</span>
    </div>
  )
}
