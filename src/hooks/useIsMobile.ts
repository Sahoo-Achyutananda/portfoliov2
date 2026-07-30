import { useEffect, useState } from 'react'

const BREAKPOINT = '(max-width: 1023px)'

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(BREAKPOINT).matches)

  useEffect(() => {
    const mql = window.matchMedia(BREAKPOINT)
    const handleChange = () => setIsMobile(mql.matches)
    mql.addEventListener('change', handleChange)
    return () => mql.removeEventListener('change', handleChange)
  }, [])

  return isMobile
}
