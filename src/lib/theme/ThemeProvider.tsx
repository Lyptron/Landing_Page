'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { MODE_KEY, STRATEGY_KEY, resolveTheme, type AutoStrategy, type ResolvedTheme, type ThemeMode } from './resolveTheme'

/** Re-run the resolver every 15 minutes while the tab is visible. */
const RECHECK_INTERVAL_MS = 15 * 60 * 1000

interface ThemeContextValue {
  mode: ThemeMode
  strategy: AutoStrategy
  resolved: ResolvedTheme
  /** Why the current theme is on, e.g. "Auto · dark until 7:00 AM". */
  reason: string
  setMode: (mode: ThemeMode) => void
  setStrategy: (strategy: AutoStrategy) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const isBrowser = typeof window !== 'undefined'

function readMode(defaultMode: ThemeMode): ThemeMode {
  const saved = isBrowser ? window.localStorage.getItem(MODE_KEY) : null
  return saved === 'light' || saved === 'dark' || saved === 'auto' ? saved : defaultMode
}

const readStrategy = (): AutoStrategy =>
  isBrowser && window.localStorage.getItem(STRATEGY_KEY) === 'system' ? 'system' : 'fixed'

const readPrefersDark = () => (isBrowser ? window.matchMedia('(prefers-color-scheme: dark)').matches : undefined)

/**
 * Apply `data-theme` to <html> (always present, even before the admin
 * shell hydrates — see noFlashScript) and directly to every `.admin-shell`
 * element. The globals.css dark block matches either selector, so the page
 * never flashes the light palette on a dark-mode reload.
 */
function applyDataTheme(resolved: ResolvedTheme) {
  document.documentElement.setAttribute('data-theme', resolved)
  document.querySelectorAll<HTMLElement>('.admin-shell, .client-shell').forEach((el) => {
    el.setAttribute('data-theme', resolved)
  })
}

function describeReason(mode: ThemeMode, strategy: AutoStrategy, resolved: ResolvedTheme): string {
  if (mode !== 'auto') return `Forced ${mode}`
  if (strategy === 'system') return `Auto · matching system ${resolved} mode`
  return resolved === 'dark' ? 'Auto · dark until 7:00 AM' : 'Auto · light until 7:00 PM'
}

export function ThemeProvider({ children, defaultMode = 'auto' }: { children: React.ReactNode; defaultMode?: ThemeMode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => readMode(defaultMode))
  const [strategy, setStrategyState] = useState<AutoStrategy>(readStrategy)
  const [prefersDark, setPrefersDark] = useState(readPrefersDark)
  const [now, setNow] = useState(() => new Date())

  // Track system color-scheme preference for the "system" auto strategy.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => setPrefersDark(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Re-check every 15 minutes while the tab is visible — handles "page
  // left open into the evening" without requiring a reload.
  useEffect(() => {
    const tick = () => {
      if (document.visibilityState === 'visible') setNow(new Date())
    }
    const interval = window.setInterval(tick, RECHECK_INTERVAL_MS)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])

  const resolved = resolveTheme(mode, strategy, now, prefersDark)

  useEffect(() => {
    applyDataTheme(resolved)
  }, [resolved])

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next)
    window.localStorage.setItem(MODE_KEY, next)
  }, [])

  const setStrategy = useCallback((next: AutoStrategy) => {
    setStrategyState(next)
    window.localStorage.setItem(STRATEGY_KEY, next)
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({ mode, strategy, resolved, reason: describeReason(mode, strategy, resolved), setMode, setStrategy }),
    [mode, strategy, resolved, setMode, setStrategy]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useThemeMode(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useThemeMode must be used within a ThemeProvider')
  return ctx
}
