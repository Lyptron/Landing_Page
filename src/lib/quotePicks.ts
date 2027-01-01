import { useSyncExternalStore } from 'react'
import type { ProjectType } from './contact'

// The services ticked for a quote. Shared, so the navbar's Pricing menu and the quote on the home page always agree.
const NONE: ProjectType[] = []
let picks = NONE
const listeners = new Set<() => void>()

export const getQuotePicks = () => picks

export function setQuotePicks(next: ProjectType[]) {
  picks = next
  listeners.forEach((listener) => listener())
}

export const toggleQuotePick = (type: ProjectType) =>
  setQuotePicks(picks.includes(type) ? picks.filter((pick) => pick !== type) : [...picks, type])

export function subscribeQuotePicks(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const useQuotePicks = () => useSyncExternalStore(subscribeQuotePicks, getQuotePicks, () => NONE)
