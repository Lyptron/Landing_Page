export interface Trade {
  name: string
  /** Rupees for a full day and a half day. */
  full: number
  half: number
  fullDays: number
  halfDays: number
}

/** The same example day the Nirmaan website shows. */
export const TRADES: Trade[] = [
  { name: 'Head Mason', full: 1100, half: 600, fullDays: 2, halfDays: 0 },
  { name: 'Mason', full: 900, half: 500, fullDays: 6, halfDays: 1 },
  { name: 'M.Helper', full: 700, half: 400, fullDays: 8, halfDays: 1 },
  { name: 'F.Helper', full: 650, half: 350, fullDays: 5, halfDays: 0 },
]

const MOST = 30

export const due = (t: Trade) => t.fullDays * t.full + t.halfDays * t.half

/** Adds or removes one full-day worker, never below none or above 30. */
export const mark = (trades: Trade[], index: number, by: 1 | -1) =>
  trades.map((t, i) => (i === index ? { ...t, fullDays: Math.min(MOST, Math.max(0, t.fullDays + by)) } : t))

export function totals(trades: Trade[]) {
  const onSite = trades.reduce((n, t) => n + t.fullDays, 0)
  const halfDays = trades.reduce((n, t) => n + t.halfDays, 0)
  return { onSite, halfDays, total: onSite + halfDays, wages: trades.reduce((n, t) => n + due(t), 0) }
}

export const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
