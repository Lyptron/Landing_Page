/**
 * Reports a failed Supabase write. Returns true when there was an error, so a
 * handler can stop before it closes the form or updates the list:
 *
 *   if (saveFailed(error, 'save this lead')) return
 */
export function saveFailed(error: unknown, action: string): boolean {
  if (!error) return false
  const message = (error as { message?: string }).message || String(error)
  console.error(`Couldn't ${action}:`, error)
  alert(`Couldn't ${action}: ${message}`)
  return true
}
