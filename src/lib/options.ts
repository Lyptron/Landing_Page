// The choices offered by more than one admin page.
export const PROJECT_STAGES = ['Backlog', 'Design', 'Development', 'Review', 'Completed']

export const LEAD_STAGES = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted', 'Lost']

export const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
]

export const PROJECT_HEALTH = [
  { value: 'on-track', label: 'On Track', color: 'var(--cp-emerald)' },
  { value: 'at-risk', label: 'At Risk', color: 'var(--cp-amber)' },
  { value: 'delayed', label: 'Delayed', color: 'var(--cp-red)' },
]

export const EXPENSE_CATEGORIES = [
  { value: 'tools', label: 'Tools & Software' },
  { value: 'salaries', label: 'Salaries' },
  { value: 'marketing', label: 'Marketing & Ads' },
  { value: 'operations', label: 'Operations' },
  { value: 'other', label: 'Other' },
]
