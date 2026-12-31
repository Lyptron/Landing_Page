import { useCallback, useEffect, useRef } from 'react'

/** Timeouts that are all cancelled together, on demand or on unmount. */
export function useTimers() {
  const ids = useRef<number[]>([])
  const clear = useCallback(() => {
    ids.current.forEach((id) => window.clearTimeout(id))
    ids.current = []
  }, [])
  const later = useCallback((ms: number, fn: () => void) => {
    ids.current.push(window.setTimeout(fn, ms))
  }, [])
  useEffect(() => clear, [clear])
  return { later, clear }
}
