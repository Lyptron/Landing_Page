/** Whole days from now until a date, negative once it has passed. */
export function daysUntil(date: string | null | undefined) {
  return date ? Math.ceil((new Date(date).getTime() - Date.now()) / 86400000) : null
}

/** Short age, such as "5m ago", "3h ago" or "2d ago". */
export function timeAgo(date: string | null | undefined) {
  if (!date) return '-'
  const mins = Math.floor((Date.now() - new Date(date).getTime()) / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`
}
