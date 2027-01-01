/** The sections in the bar, in page order. Ids match the sections on the home page (see CHAPTERS). */
export const NAV_LINKS = [
  { id: 'about', name: 'Who We Are' },
  { id: 'services', name: 'Services' },
  { id: 'work', name: 'Work' },
  { id: 'team', name: 'Team' },
  { id: 'process', name: 'Process' },
  { id: 'pricing', name: 'Pricing' },
] as const

export type NavId = (typeof NAV_LINKS)[number]['id']
